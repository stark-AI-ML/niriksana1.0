import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import * as d3 from "d3";
import { useNiriksana } from '../../context/NiriksanaContext';


const GEOJSON_URL =
  "https://raw.githubusercontent.com/india-in-data/india-states-2019/master/india_states.geojson";
const CACHE_KEY = "india_osint_optimized_v3";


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
  const { selectedStates, toggleState: contextToggleState } = useNiriksana();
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
  const selectedStatesSetRef = useRef(new Set(['Uttar Pradesh']));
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
    let left = clientX + 10;
    let top = clientY + 15;
    const maxX = window.innerWidth - tooltip.offsetWidth - 8;
    const maxY = window.innerHeight - tooltip.offsetHeight - 8;
    if (left > maxX) left = clientX - tooltip.offsetWidth - 10;
    if (top > maxY) top = clientY - tooltip.offsetHeight - 10;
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
      svg.style.width = "100%";
      svg.style.height = "100%";
      svg.style.display = "block";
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
        // Sync with context
        contextToggleState(stateName);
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

  // ---------- Extra styles (injected once) ----------
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .state {
        fill: rgba(0, 45, 65, 0.7);
        stroke: #2affff;
        stroke-width: 0.85px;
        transition: fill 0.12s ease-out, stroke-width 0.1s, filter 0.1s;
        cursor: crosshair;
        vector-effect: non-scaling-stroke;
      }
      .state:hover {
        fill: rgba(0, 210, 255, 0.45);
        stroke: white;
        stroke-width: 1.6px;
        filter: drop-shadow(0 0 4px cyan);
      }
      .state.selected {
        fill: #ff2a5ecc;
        stroke: #ffffff;
        stroke-width: 2px;
        filter: drop-shadow(0 0 6px #ff2a5e);
        animation: softPulseSelect 1.8s infinite ease;
      }
      @keyframes softPulseSelect {
        0% { filter: drop-shadow(0 0 2px #ff2a5e); stroke-width: 2px; }
        100% { filter: drop-shadow(0 0 9px #ff6a9e); stroke-width: 2.1px; }
      }
      .tooltip {
        position: fixed;
        background: rgba(0, 12, 24, 0.98);
        backdrop-filter: blur(12px);
        border-left: 4px solid #00f3ff;
        border-radius: 8px;
        padding: 6px 15px;
        color: #bffff0;
        font-weight: bold;
        font-size: 0.8rem;
        pointer-events: none;
        z-index: 10000;
        white-space: nowrap;
        box-shadow: 0 4px 18px rgba(0,0,0,0.5);
        font-family: monospace;
        transition: opacity 0.08s;
        opacity: 0;
      }
      .tooltip:before {
        content: "🔍 ";
        filter: drop-shadow(0 0 2px cyan);
      }
      .map-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 3;
        pointer-events: auto;
        filter: drop-shadow(0 2px 3px rgba(0,0,0,0.4));
      }
      .loader-overlay {
        position: absolute;
        inset: 0;
        background: #01040cee;
        backdrop-filter: blur(8px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 30;
        color: #00f3ff;
        font-size: 1rem;
        border-radius: 32px;
        font-weight: bold;
        gap: 12px;
      }
      .blink-cursor {
        display: inline-block;
        width: 8px;
        height: 12px;
        background-color: #00f3ff;
        margin-left: 8px;
        animation: blinkStep 1s step-end infinite;
        vertical-align: middle;
        box-shadow: 0 0 4px cyan;
      }
      @keyframes blinkStep {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }
      .log-line:before {
        content: "> ";
        color: #00f3ff;
        font-weight: bold;
      }
      @keyframes glitchText {
        0%, 92%, 100% { text-shadow: 0 0 6px #00f3ff; transform: skew(0deg); }
        94% { text-shadow: -1px 0 #ff2a5e, 1px 0 #00f3ff; transform: skew(1deg); }
        97% { text-shadow: 1px 0 #ff2a5e, -1px 0 #00f3ff; transform: skew(-0.5deg); }
      }
      .scanlines-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 20;
        opacity: 0.35;
      }
      .scanlines {
        width: 100%;
        height: 200%;
        background: repeating-linear-gradient(0deg, rgba(0, 255, 200, 0.07) 0px, rgba(0, 255, 200, 0.07) 2px, transparent 2px, transparent 8px);
        animation: driftScan 10s linear infinite;
      }
      @keyframes driftScan {
        0% { transform: translateY(0); }
        100% { transform: translateY(-50%); }
      }
      .log-area {
        scrollbar-width: thin;
        scrollbar-color: #00f3ff #051220;
      }
      .log-area::-webkit-scrollbar {
        width: 4px;
      }
      .log-area::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.3);
        border-radius: 2px;
      }
      .log-area::-webkit-scrollbar-thumb {
        background: #00f3ff;
        border-radius: 2px;
        box-shadow: 0 0 4px rgba(0, 243, 255, 0.5);
      }
      .log-area::-webkit-scrollbar-thumb:hover {
        background: #2affff;
      }

      /* ----- Responsive terminal panel ----- */
      .terminal-panel {
        position: absolute;
        top: 8px;
        right: 8px;
        background: rgba(2, 8, 18, 0.95);
        backdrop-filter: blur(14px);
        border-radius: 4px;
        border: 1px solid rgba(0, 243, 255, 0.5);
        border-left: 2px solid #00f3ff;
        padding: 4px;
        color: #bbffdd;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.8);
        z-index: 100;
        display: flex;
        flex-direction: column;
        width: clamp(80px, 10vw, 120px);
        max-height: clamp(60px, 8vh, 85px);
        font-size: 0.35rem;
        transition: all 0.3s ease;
      }

      @media (max-width: 768px) {
        .terminal-panel {
          top: 4px;
          right: 4px;
          width: 80px;
          max-height: 55px;
          padding: 2px 4px;
          border-radius: 4px;
        }
        .terminal-panel .log-area {
          max-height: calc(100% - 15px);
          font-size: 0.3rem;
        }
        .terminal-panel .log-line {
          font-size: 0.3rem;
          margin: 0;
          line-height: 1.1;
        }
        .terminal-panel .header {
          padding-bottom: 2px;
          margin-bottom: 2px;
          min-height: 10px;
        }
      }

      .terminal-panel .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #00f3ff;
        padding-bottom: 2px;
        margin-bottom: 2px;
        font-weight: bold;
        letter-spacing: 0.2px;
        min-height: 10px;
      }

      .terminal-panel .header span {
        color: #00f3ff;
        text-shadow: 0 0 2px cyan;
        font-size: inherit;
      }

      .terminal-panel .clear-btn {
        background: none;
        border: none;
        color: #00f3ff;
        font-family: monospace;
        font-size: 0.55rem;
        cursor: pointer;
        opacity: 0.8;
        transition: 0.1s;
        padding: 0 4px;
      }

      .terminal-panel .clear-btn:hover {
        opacity: 1;
      }

      .terminal-panel .log-area {
        flex: 1;
        min-height: 40px;
        overflow-y: auto;
        line-height: 1.3;
        font-size: inherit;
      }

      .terminal-panel .log-line {
        margin: 2px 0;
        opacity: 0.9;
        white-space: pre-wrap;
        word-break: break-word;
        border-left: 1px solid transparent;
      }

      .terminal-panel .cursor {
        display: inline-block;
        width: 4px;
        height: 8px;
        background-color: #00f3ff;
        animation: blinkStep 1s step-end infinite;
        margin-left: auto;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // ---------- Sync internal ref with context (context → ref for D3 visual classes) ----------
  useEffect(() => {
    const newSet = new Set(selectedStates);
    selectedStatesSetRef.current = newSet;
    updateSelectedClasses();
  }, [selectedStates, updateSelectedClasses]);

  // ---------- Render (only terminal panel re-renders on state change) ----------
  return (
    <div
      ref={mapContainerRef}
      className="map-overlay"
      style={{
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

        {/* Terminal Panel - Responsive */}
        <div className="terminal-panel">
          <div className="header">
            <span>⛁ TERMINAL</span>
            <button
              onClick={clearLogs}
              className="clear-btn"
              title="Clear logs"
            >
              [CLR]
            </button>
          </div>
          <div className="log-area">
            {logs.slice(-12).map((log, idx) => (
              <div key={idx} className="log-line">
                {log}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
            <div className="cursor" />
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