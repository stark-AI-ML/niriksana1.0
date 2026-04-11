import React, { useRef, useEffect } from 'react';
import './logo.css';

const Logo = ({ size = '2.2rem' }) => {
  const circuitsRef = useRef(null);
  const bodyRef = useRef(null);
  const headRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const xAxis = (window.innerWidth / 2 - e.clientX) / 28;
      const yAxis = (window.innerHeight / 2 - e.clientY) / 28;

      if (circuitsRef.current) {
        circuitsRef.current.style.transform = `translate(${xAxis * 0.2}px, ${yAxis * 0.2}px)`;
      }
      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate(${xAxis * 0.6}px, ${yAxis * 0.6}px)`;
      }
      if (headRef.current) {
        headRef.current.style.transform = `translate(${xAxis * 1.2}px, ${yAxis * 1.2}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const normalizedSize = typeof size === 'number' ? `${size}px` : size;

  const containerStyle = {
    width: 'auto',
    height: normalizedSize,
    minHeight: '24px',
    minWidth: '40px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const logoContainerStyle = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div className="cyber-hawk" style={containerStyle}>
      <div className="logo-container" style={logoContainerStyle}>
        <svg viewBox="60 120 900 700" xmlns="http://www.w3.org/2000/svg">
          {/* LAYER 1: CIRCUITS */}
          <g id="layer-circuits" ref={circuitsRef} style={{ transformOrigin: '50% 50%' }}>
                {/* Circuit traces with thicker lines */}
                <path className="circuit-trace" d="M 650,300 L 500,300 L 400,200 L 150,200 L 100,150" strokeWidth="6" />
                <path className="circuit-trace" d="M 600,400 L 450,400 L 350,300 L 120,300 L 80,260" strokeWidth="6" />
                <path className="circuit-trace" d="M 620,500 L 480,500 L 380,400 L 180,400 L 130,350" strokeWidth="6" />
                <path className="circuit-trace" d="M 600,640 L 520,640 L 420,540 L 250,540 L 180,470" strokeWidth="6" />
                <path className="circuit-trace" d="M 580,720 L 500,720 L 450,670 L 300,670 L 250,620" strokeWidth="6" />
                <path className="circuit-trace" d="M 450,400 L 450,350 L 500,300" strokeWidth="6" />
                <path className="circuit-trace" d="M 380,400 L 380,480 L 400,500" strokeWidth="6" />
                <path className="circuit-trace" d="M 250,500 L 250,450 L 300,400" strokeWidth="6" />

                {/* Circuit flows with thicker lines */}
                <path id="cf-1" className="circuit-flow" d="M 650,300 L 500,300 L 400,200 L 150,200 L 100,150" strokeWidth="6" />
                <path id="cf-2" className="circuit-flow" d="M 600,400 L 450,400 L 350,300 L 120,300 L 80,260" strokeWidth="6" />
                <path id="cf-3" className="circuit-flow" d="M 620,500 L 480,500 L 380,400 L 180,400 L 130,350" strokeWidth="6" />
                <path id="cf-4" className="circuit-flow" d="M 600,640 L 520,640 L 420,540 L 250,540 L 180,470" strokeWidth="6" />
                <path id="cf-5" className="circuit-flow" d="M 580,720 L 500,720 L 450,670 L 300,670 L 250,620" strokeWidth="6" />

                {/* Nodes with larger radius */}
                <circle className="bg-node" cx="100" cy="150" r="19" />
                <circle className="bg-node" cx="80" cy="260" r="19" />
                <circle className="bg-node" cx="130" cy="350" r="19" />
                <circle className="bg-node" cx="180" cy="470" r="19" />
                <circle className="bg-node" cx="250" cy="620" r="19" />
            </g>

          {/* LAYER 2: BODY / FEATHERS */}
          <g id="layer-body" ref={bodyRef} style={{ transformOrigin: '60% 50%' }}>
            <path className="v-feather-dark" d="M 500,350 L 600,800 L 450,750 L 400,600 L 450,450 Z" />
            <polygon className="v-feather-mid" points="660,350 630,420 600,360 630,380" />
            <polygon className="v-feather-dark" points="620,360 590,430 560,370 590,390" />
            <polygon className="v-feather-mid" points="580,370 550,440 520,380 550,400" />
            <polygon className="v-feather-magenta" points="540,375 510,450 480,385 510,410" />
            <polygon className="v-feather-mid" points="670,410 640,490 610,420 640,450" />
            <polygon className="v-feather-dark" points="630,420 600,500 570,430 600,460" />
            <polygon className="v-feather-mid" points="590,430 560,510 530,440 560,470" />
            <polygon className="v-feather-magenta" points="550,435 520,520 490,445 520,480" />
            <polygon className="v-feather-dark" points="510,440 480,510 450,450 480,480" />
            <polygon className="v-feather-dark" points="680,480 640,570 600,490 640,520" />
            <polygon className="v-feather-mid" points="630,490 590,580 550,500 590,530" />
            <polygon className="v-feather-dark" points="580,500 540,590 500,510 540,540" />
            <polygon className="v-feather-magenta" points="530,510 490,600 450,520 490,550" />
            <polygon className="v-feather-mid" points="490,520 450,600 410,530 450,560" />
            <polygon className="v-feather-mid" points="650,560 600,660 550,570 600,600" />
            <polygon className="v-feather-dark" points="590,570 540,670 490,580 540,610" />
            <polygon className="v-feather-mid" points="530,580 480,680 430,590 480,620" />
            <polygon className="v-feather-dark" points="480,590 430,680 380,600 430,630" />
            <polygon className="v-feather-magenta" points="620,640 560,750 500,650 560,690" />
            <polygon className="v-feather-mid" points="550,650 490,760 430,660 490,700" />
            <polygon className="v-feather-dark" points="480,660 420,760 360,670 420,710" />
          </g>

          {/* LAYER 3: HEAD & ARMOR */}
          <g id="layer-head" ref={headRef} style={{ transformOrigin: '70% 30%' }}>
            <polygon className="armor-plate" points="600,320 630,220 700,200 750,240 730,300 660,340" />
            <polygon className="armor-highlight" points="640,230 690,210 730,245 680,280" />
            <polygon className="armor-plate" points="660,340 730,300 780,340 740,410 680,390" />
            <polygon className="armor-highlight" points="720,310 765,340 730,390 700,360" />
            <path className="beak" d="M 750,240 L 830,250 L 880,280 L 920,330 L 930,390 L 900,380 L 870,350 L 830,330 L 780,340 Z" />
            <polygon className="beak-inner" points="760,255 830,270 880,310 840,320 780,310" />
            <polygon className="beak" points="740,410 780,340 830,340 860,380 810,410" />
            <polygon className="beak-inner" points="755,395 785,355 820,355 835,380" />
            <polygon className="armor-plate" points="700,200 780,220 810,250 750,240" />
            <polygon className="v-feather-magenta" points="710,210 770,225 740,235" />
            <polygon className="eye-socket" points="720,250 760,255 770,285 740,300 710,280" />
            <polygon className="armor-highlight" points="730,260 750,263 755,280 740,290 725,275" />
            <ellipse className="eye-core" cx="742" cy="275" rx="6.5" ry="10.5" />
            <circle className="eye-highlight" cx="746" cy="271" r="2.2" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Logo;