import React, { useState, useEffect, useRef, useCallback, memo } from 'react'
import * as d3 from "d3"
import './indiaMap.css'


// -----------------------------------------------------------------------------
// CONSTANTS
// -----------------------------------------------------------------------------
const GEOJSON_URL =
  "https://raw.githubusercontent.com/india-in-data/india-states-2019/master/india_states.geojson";
const CACHE_KEY = "india_osint_optimized_v3";

// -----------------------------------------------------------------------------
// HELPER: Prune GeoJSON (keep only state name)
// -----------------------------------------------------------------------------

function pruneGeoJSON(rawGeoJson) {
  if (!rawGeoJson || rawGeoJson.type !== "FeatureCollection") return null;
  const pruned = {
    type: "FeatureCollection",
    features: [],
  };
  for (const feature of rawGeoJson.features) {
    const props = feature.properties;
    let stateName = props.ST_NM || props.NAME_1 || props.name || "UNKNOWN";
    if (stateName === "UNKNOWN" && props.NAME_0 === "India") {
      stateName = props.NAME_1 || "Territory";
    }
    pruned.features.push({
      type: "Feature",
      properties: { name: stateName },
      geometry: feature.geometry,
    });
  }
  return pruned;
}

// -----------------------------------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------------------------------
const IndiaCyberMap = memo(() => {
  // ---------- State that may re-render (only logs and loading) ----------
  const [logs, setLogs] = useState([
    "[BOOT] neural map interface v3.0 — low latency mode",
    "[CACHE] optimized storage engine ready",
  ]);
  const [loading, setLoading] = useState(true);

  // ---------- Refs (no re-render) ----------
  const mapContainerRef = useRef(null);
  const svgRef = useRef(null);
  const tooltipRef = useRef(null);
  const lastHoveredStateRef = useRef(null);
  const selectedStatesSetRef = useRef(new Set());
  const pathElementsRef = useRef(null);
  const pendingTooltipMoveRef = useRef(false);

  // ---------- Log helper (updates state, triggers re-render only for logs) ----------
  const addLog = useCallback((message, type = "info") => {
    let prefix = "";
    switch (type) {
      case "cache":
        prefix = "[CACHE] ";
        break;
      case "error":
        prefix = "[!] ";
        break;
      case "click":
        prefix = "[TARGET] ";
        break;
      case "system":
        prefix = "[SYS] ";
        break;
      default:
        prefix = "[INFO] ";
    }
    const logLine = prefix + message;
    setLogs((prev) => [...prev.slice(-27), logLine]); // keep last 28 lines
  }, []);

  const clearLogs = useCallback(() => {
    setLogs([
      "[SYS] terminal buffer flushed",
      "[BOOT] neural map interface v3.0 — low latency mode",
      "[CACHE] optimized storage engine ready",
    ]);
  }, []);

  // ---------- Imperative UI updates (no re-render) ----------
  const updateSelectedClasses = useCallback(() => {
    if (!pathElementsRef.current) return;
    pathElementsRef.current.each(function (d) {
      const isSelected = selectedStatesSetRef.current.has(d.properties.name);
      d3.select(this).classed("selected", isSelected);
    });
  }, []);

  // ---------- Tooltip positioning (RAF throttled) ----------
  const updateTooltipPosition = useCallback((clientX, clientY) => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;
    let left = clientX + 16;
    let top = clientY - 32;
    const maxX = window.innerWidth - tooltip.offsetWidth - 8;
    const maxY = window.innerHeight - tooltip.offsetHeight - 8;
    if (left > maxX) left = clientX - tooltip.offsetWidth - 10;
    if (top < 8) top = clientY + 18;
    if (top > maxY) top = maxY;
    tooltip.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  }, []);

  // ---------- Render D3 map (ONCE) ----------
  const renderMap = useCallback(
    (geoData) => {
      if (!mapContainerRef.current) return;

      // Clear previous SVG if any
      if (svgRef.current) {
        svgRef.current.remove();
      }

      // Create new SVG element
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "map-svg");
      svg.setAttribute("viewBox", "0 0 800 800");
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      svg.style.willChange = "contents";
      mapContainerRef.current.appendChild(svg);
      svgRef.current = svg;

      const d3Svg = d3.select(svg);
      const projection = d3.geoMercator().fitSize([800, 800], geoData);
      const pathGenerator = d3.geoPath().projection(projection);

      // Draw states
      const statesGroup = d3Svg.append("g").attr("class", "states-layer");

      const paths = statesGroup
        .selectAll(".state")
        .data(geoData.features)
        .enter()
        .append("path")
        .attr("class", "state")
        .attr("d", (d) => pathGenerator(d));

      // Store reference for class updates
      pathElementsRef.current = paths;

      // Apply initial selected classes
      updateSelectedClasses();

      // ---------- Event handlers (imperative) ----------
      const onMouseOver = (event, d) => {
        const stateName = d.properties.name;
        const uniqueId = Math.floor(Math.random() * 0xffff).toString(16).slice(0, 4);
        const tooltip = tooltipRef.current;
        if (tooltip) {
          tooltip.style.opacity = "1";
          tooltip.innerHTML = `<strong>${stateName}</strong>  |  SIG:0x${uniqueId.toUpperCase()} | <span style="color:#ffaa44;">ACTIVE</span>`;
          updateTooltipPosition(event.clientX, event.clientY);
        }
        if (lastHoveredStateRef.current !== stateName) {
          lastHoveredStateRef.current = stateName;
          addLog(`hover → ${stateName}`, "info");
        }
        d3.select(event.currentTarget).attr("stroke-width", "1.5px");
      };

      const onMouseMove = (event) => {
        if (!tooltipRef.current || tooltipRef.current.style.opacity === "0") return;
        if (!pendingTooltipMoveRef.current) {
          pendingTooltipMoveRef.current = true;
          requestAnimationFrame(() => {
            updateTooltipPosition(event.clientX, event.clientY);
            pendingTooltipMoveRef.current = false;
          });
        }
      };

      const onMouseOut = (event) => {
        if (tooltipRef.current) tooltipRef.current.style.opacity = "0";
        d3.select(event.currentTarget).attr("stroke-width", "0.85px");
      };

      const onClick = (event, d) => {
        const stateName = d.properties.name;
        const isCurrentlySelected = selectedStatesSetRef.current.has(stateName);
        if (isCurrentlySelected) {
          selectedStatesSetRef.current.delete(stateName);
          addLog(`${stateName} :: TRACKING TERMINATED`, "click");
        } else {
          selectedStatesSetRef.current.add(stateName);
          addLog(`${stateName} :: MARKED ACTIVE TRACKING | priority high`, "click");
        }
        updateSelectedClasses();
        if (navigator.vibrate) navigator.vibrate(20);
      };

      paths.each(function (d) {
        const el = this;
        el.addEventListener("mouseover", (e) => onMouseOver(e, d));
        el.addEventListener("mousemove", onMouseMove);
        el.addEventListener("mouseout", onMouseOut);
        el.addEventListener("click", (e) => onClick(e, d));
      });

      // Double-click reset on container
      const resetSelections = () => {
        if (selectedStatesSetRef.current.size === 0) return;
        selectedStatesSetRef.current.clear();
        updateSelectedClasses();
        addLog("ALL TRACKING FLAGS RESET — system cleared", "system");
      };
      mapContainerRef.current.addEventListener("dblclick", resetSelections);

      // Touch support
      let activeTouch = false;
      const onTouchStart = (e) => {
        const touch = e.touches[0];
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        if (target?.classList?.contains("state")) {
          e.preventDefault();
          const fakeEvent = new MouseEvent("mouseover", { clientX: touch.clientX, clientY: touch.clientY });
          target.dispatchEvent(fakeEvent);
          updateTooltipPosition(touch.clientX, touch.clientY);
          activeTouch = true;
        }
      };

      const onTouchMove = (e) => {
        if (activeTouch && e.touches[0]) {
          const touch = e.touches[0];
          updateTooltipPosition(touch.clientX, touch.clientY);
        }
      };
      const onTouchEnd = () => {
        if (tooltipRef.current) tooltipRef.current.style.opacity = "0";
        activeTouch = false;
        lastHoveredStateRef.current = null;
      };
      mapContainerRef.current.addEventListener("touchstart", onTouchStart);
      mapContainerRef.current.addEventListener("touchmove", onTouchMove);
      mapContainerRef.current.addEventListener("touchend", onTouchEnd);

      // Store cleanup functions
      const cleanup = () => {
        mapContainerRef.current?.removeEventListener("dblclick", resetSelections);
        mapContainerRef.current?.removeEventListener("touchstart", onTouchStart);
        mapContainerRef.current?.removeEventListener("touchmove", onTouchMove);
        mapContainerRef.current?.removeEventListener("touchend", onTouchEnd);
        paths.each(function () {
          this.removeEventListener("mouseover", onMouseOver);
          this.removeEventListener("mousemove", onMouseMove);
          this.removeEventListener("mouseout", onMouseOut);
          this.removeEventListener("click", onClick);
        });
      };
      return cleanup;
    },
    [addLog, updateSelectedClasses, updateTooltipPosition]
  );

  // ---------- Load data and initialize map (once) ----------
  useEffect(() => {
    let isMounted = true;
    let cleanupFn;

    const loadMap = async () => {
      setLoading(true);
      try {
        // Check cache
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          try {
            const parsed = JSON.parse(cached);
            if (parsed?.type === "FeatureCollection" && parsed.features?.length) {
              addLog("localStorage HIT — ultra-fast pruned map", "cache");
              if (isMounted) {
                cleanupFn = renderMap(parsed);
                setLoading(false);
              }
              return;
            }
          } catch {
            localStorage.removeItem(CACHE_KEY);
          }
        }

        addLog("fetching fresh geometry & applying prune", "cache");
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);
        const response = await fetch(GEOJSON_URL, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const rawGeoJson = await response.json();
        const optimizedGeo = pruneGeoJSON(rawGeoJson);
        if (!optimizedGeo || optimizedGeo.features.length === 0) throw new Error("Invalid geometry");

        // Store in cache
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(optimizedGeo));
          addLog(`cached optimized dataset (${JSON.stringify(optimizedGeo).length / 1024} KB)`, "cache");
        } catch {
          // ignore quota errors
        }

        if (isMounted) {
          cleanupFn = renderMap(optimizedGeo);
          setLoading(false);
        }
      } catch (err) {
        console.warn(err);
        addLog(`CRITICAL: ${err.message} — fallback mode`, "error");
        if (isMounted) {
          setLoading(false);
          // Show fallback message in container
          if (mapContainerRef.current) {
            const fallbackDiv = document.createElement("div");
            fallbackDiv.style.position = "absolute";
            fallbackDiv.style.inset = "0";
            fallbackDiv.style.display = "flex";
            fallbackDiv.style.alignItems = "center";
            fallbackDiv.style.justifyContent = "center";
            fallbackDiv.style.background = "#000000aa";
            fallbackDiv.style.color = "#ff5e7e";
            fallbackDiv.style.fontFamily = "monospace";
            fallbackDiv.style.backdropFilter = "blur(12px)";
            fallbackDiv.style.zIndex = "40";
            fallbackDiv.innerHTML =
              "<div style='text-align:center'>⚠️ OSINT LINK INTERRUPTED ⚠️<br>RETRYING IN BACKGROUND...</div>";
            mapContainerRef.current.appendChild(fallbackDiv);
            setTimeout(() => {
              if (fallbackDiv && mapContainerRef.current?.contains(fallbackDiv)) {
                fallbackDiv.remove();
              }
              loadMap(); // retry
            }, 4000);
          }
        }
      }
    };

    loadMap();

    return () => {
      isMounted = false;
      if (cleanupFn) cleanupFn();
    };
  }, [addLog, renderMap]);

  // ---------- Render (only terminal panel re-renders on state change) ----------
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100vh",
        padding: "16px",
        background: "radial-gradient(circle at 30% 20%, #051220, #010409)",
      }}
    >
      <div
        ref={mapContainerRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          maxWidth: "1200px",
          maxHeight: "900px",
          background: "radial-gradient(circle at 30% 20%, #051220, #010409)",
          borderRadius: "32px",
          border: "1px solid rgba(0, 242, 255, 0.6)",
          boxShadow: "0 20px 35px -8px black, inset 0 0 25px rgba(0,255,255,0.1)",
          overflow: "hidden",
          transform: "translateZ(0)",
        }}
      >
        <div ref={tooltipRef} className="tooltip" />
        
        {loading && (
          <div className="loader-overlay">
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              ⟁ DECRYPTING GEOMETRY & OPTIMIZING
              <span className="blink-cursor" style={{ background: "#0ff" }} />
            </div>
          </div>
        )}

        {/* Terminal Panel - Top Right Corner */}
        <div
          className="terminal-panel"
          style={
            {
  position: "absolute",
  top: "2%",
  right: "2%",
  width: "clamp(120px, 19%, 10px)",   // responsive width
  aspectRatio: "3 / 2",               // keeps width > height
  background: "rgba(2, 8, 18, 0.95)",
  backdropFilter: "blur(14px)",
  borderRadius: "12px",
  border: "1px solid #00f3ff",
  borderLeft: "3px solid #00f3ff",
  padding: "0.5% 0.7%",
  fontSize: "clamp(0.55rem, 0.8vw, 0.75rem)", // scales text
  color: "#bbffdd",
  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.8)",
  zIndex: "100",
  display: "flex",
  flexDirection: "column",
}

}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #00f3ff",
              paddingBottom: "6px",
              marginBottom: "6px",
              fontWeight: "bold",
              letterSpacing: "0.5px",
              minHeight: "18px",
            }}
          >
            <span style={{ color: "#00f3ff", textShadow: "0 0 2px cyan", fontSize: "0.6rem" }}>
              ⛁ OSINT_FEED
            </span>
            <button
              onClick={clearLogs}
              style={{
                background: "none",
                border: "none",
                color: "#00f3ff",
                fontFamily: "monospace",
                fontSize: "0.55rem",
                cursor: "pointer",
                opacity: 0.8,
                transition: "0.1s",
                padding: "0 4px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
              title="Clear logs"
            >
              [CLR]
            </button>
          </div>
          <div
            className="log-area"
            style={{
              flex: "1",
              minHeight: "60px",
              maxHeight: "200px",
              overflowY: "auto",
              lineHeight: "1.3",
              fontSize: "0.58rem",
            }}
          >
            {logs.slice(-12).map((log, idx) => (
              <div
                key={idx}
                className="log-line"
                style={{
                  margin: "2px 0",
                  opacity: 0.9,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  borderLeft: "1px solid transparent",
                }}
              >
                {log}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
            <span className="blink-cursor" style={{ width: "4px", height: "8px" }} />
          </div>
        </div>
      </div>

      <div className="scanlines-container">
        <div className="scanlines" />
      </div>
    </div>
  );
});

IndiaCyberMap.displayName = "IndiaCyberMap";

export default IndiaCyberMap;