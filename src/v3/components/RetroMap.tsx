import React, { useState } from 'react';
import { playClickSound } from '../sound';

const DEFAULT_ZOOM = 1.35;

export const RetroMap: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState(DEFAULT_ZOOM);
  const [activePin, setActivePin] = useState<'kiit' | 'transit'>('kiit');

  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{ 
        flexDirection: 'column', 
        overflowY: 'auto', 
        padding: '6px', 
        backgroundColor: '#c0c0c0',
        gap: '6px'
      }}
    >
      {/* Map Toolstrip / Header */}
      <div 
        className="w95-box-raised" 
        style={{ 
          background: '#d4d0c8', 
          padding: '3px 6px', 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          fontWeight: 'bold',
          color: '#000'
        }}
      >
        <span>MAP VIEWER - CARTOGRAPHY ATLAS</span>
        <span style={{ fontSize: 10, color: '#444' }}>Scale 1:25,000</span>
      </div>

      {/* Street & City Vector Map Canvas (Styled directly after the light cartographic reference) */}
      <div 
        className="w95-box-sunken"
        style={{
          position: 'relative',
          width: '100%',
          height: 250,
          background: '#f2f1ec', /* Muted off-white map background */
          overflow: 'hidden',
          cursor: 'grab'
        }}
      >
        <svg 
          viewBox="0 0 400 320" 
          style={{ 
            width: '100%', 
            height: '100%', 
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: 'transform 0.15s ease'
          }}
        >
          {/* Base Urban Background Blocks */}
          <rect width="400" height="320" fill="#f0efe9" />

          {/* Urban Building Blocks / Parcel Clusters (Soft Grey #a6a6a6) */}
          <g fill="#a6a6a6">
            {/* Top Left Quadrant Urban Parcels */}
            <rect x="18" y="14" width="22" height="18" />
            <rect x="46" y="14" width="28" height="14" />
            <rect x="18" y="38" width="16" height="24" />
            <rect x="40" y="34" width="34" height="20" />
            <rect x="80" y="14" width="24" height="38" />
            <rect x="22" y="68" width="28" height="20" />
            <rect x="56" y="60" width="30" height="26" />
            <rect x="20" y="94" width="26" height="32" />
            <rect x="52" y="92" width="36" height="22" />

            {/* Central Diagonal Urban Parcels */}
            <rect x="94" y="60" width="32" height="24" />
            <rect x="132" y="52" width="28" height="28" />
            <rect x="94" y="90" width="26" height="28" />
            <rect x="126" y="86" width="32" height="32" />
            <rect x="164" y="68" width="24" height="42" />

            {/* Top Right Quadrant Urban Parcels */}
            <rect x="204" y="14" width="36" height="32" />
            <rect x="246" y="14" width="48" height="18" />
            <rect x="300" y="14" width="40" height="24" />
            <rect x="346" y="14" width="42" height="32" />
            <rect x="204" y="52" width="30" height="36" />
            <rect x="240" y="38" width="38" height="30" />
            <rect x="284" y="44" width="48" height="34" />
            <rect x="338" y="52" width="50" height="28" />
            <rect x="238" y="74" width="40" height="22" />
            <rect x="284" y="84" width="34" height="28" />
            <rect x="324" y="86" width="64" height="24" />

            {/* Mid-Lower Dense Blocks */}
            <rect x="88" y="124" width="26" height="24" />
            <rect x="120" y="124" width="30" height="30" />
            <rect x="156" y="116" width="32" height="34" />
            <rect x="84" y="154" width="30" height="26" />
            <rect x="120" y="160" width="28" height="36" />
            <rect x="154" y="156" width="36" height="28" />
            <rect x="80" y="186" width="32" height="34" />
            <rect x="118" y="202" width="30" height="28" />
            <rect x="154" y="190" width="38" height="42" />

            {/* Lower Right Quadrant Grid Blocks */}
            <rect x="238" y="154" width="46" height="36" />
            <rect x="290" y="154" width="48" height="32" />
            <rect x="344" y="154" width="44" height="38" />
            <rect x="238" y="196" width="42" height="40" />
            <rect x="286" y="192" width="52" height="34" />
            <rect x="344" y="198" width="44" height="38" />
            <rect x="238" y="242" width="48" height="42" />
            <rect x="292" y="232" width="46" height="48" />
            <rect x="344" y="242" width="44" height="46" />

            {/* Bottom-Left Blocks bordering water */}
            <rect x="52" y="184" width="22" height="22" />
            <rect x="46" y="212" width="24" height="24" />
            <rect x="76" y="226" width="28" height="28" />
            <rect x="110" y="236" width="32" height="32" />
            <rect x="68" y="260" width="34" height="32" />
            <rect x="108" y="274" width="36" height="34" />
          </g>

          {/* Parks & Green Spaces (Soft Sage Green #b5cf9e) */}
          <g fill="#b5cf9e">
            {/* Northwest Park */}
            <polygon points="12,12 36,12 36,32 24,32 12,24" />
            <rect x="60" y="38" width="16" height="18" />
            
            {/* Central Public Park (Similar to the trapezoidal green in reference) */}
            <polygon points="172,118 214,124 212,168 184,178 168,154" />
            
            {/* Large Institutional Campus Green (KIIT Campus 15 Quad) */}
            <rect x="200" y="60" width="28" height="32" />
            <polygon points="204,180 230,180 230,220 200,214" />
            <polygon points="244,106 280,106 276,144 240,140" />
            <rect x="314" y="116" width="24" height="28" />

            {/* Riverfront Greenery */}
            <polygon points="28,244 48,244 44,270 20,264" />
          </g>

          {/* Water Body (River bend in bottom-left corner #9ec4e2) */}
          <path 
            d="M -10,240 Q 30,270 12,330 L -10,330 Z" 
            fill="#9ec4e2" 
            stroke="#7ba8cc" 
            strokeWidth="1.5" 
          />

          {/* Primary Arterial Roads & Avenues (Crisp White #ffffff with subtle edge) */}
          <g stroke="#ffffff" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Main Primary Diagonal Boulevard */}
            <line x1="0" y1="140" x2="400" y2="120" strokeWidth="12" />
            <line x1="160" y1="0" x2="210" y2="320" strokeWidth="10" />

            {/* Grid Cross Streets */}
            <line x1="0" y1="60" x2="400" y2="50" strokeWidth="7" />
            <line x1="0" y1="210" x2="400" y2="210" strokeWidth="8" />
            <line x1="0" y1="270" x2="400" y2="280" strokeWidth="7" />

            <line x1="76" y1="0" x2="76" y2="320" strokeWidth="7" />
            <line x1="130" y1="0" x2="150" y2="320" strokeWidth="6" />
            <line x1="234" y1="0" x2="234" y2="320" strokeWidth="7" />
            <line x1="284" y1="0" x2="286" y2="320" strokeWidth="7" />
            <line x1="338" y1="0" x2="340" y2="320" strokeWidth="7" />

            {/* Curved Connector Links */}
            <path d="M 120,60 Q 170,90 200,140 T 260,210" strokeWidth="6" />
            <path d="M 60,140 Q 120,180 180,240" strokeWidth="5" />
          </g>

          {/* Street Centerline Guidelines (Soft grey 0.8px) */}
          <g stroke="#d5d3cb" strokeWidth="0.8" fill="none">
            <line x1="0" y1="140" x2="400" y2="120" />
            <line x1="160" y1="0" x2="210" y2="320" />
            <line x1="234" y1="0" x2="234" y2="320" />
            <line x1="0" y1="210" x2="400" y2="210" />
          </g>

          {/* Retro Location Marker 1: KIIT University (Campus 15) */}
          <g 
            transform="translate(198, 142)"
            onClick={() => { playClickSound(); setActivePin('kiit'); }}
            style={{ cursor: 'pointer' }}
          >
            {/* Subtle pulse ring */}
            <circle cx="0" cy="0" r="16" fill="none" stroke="#d32f2f" strokeWidth="1" opacity="0.4">
              <animate attributeName="r" values="8;20;8" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.4s" repeatCount="indefinite" />
            </circle>

            {/* Classic 90s Red Pin Needle */}
            <path 
              d="M 0,0 L -5,-16 A 6,6 0 1,1 5,-16 Z" 
              fill="#d32f2f" 
              stroke="#000000" 
              strokeWidth="1.2" 
            />
            <circle cx="0" cy="-16" r="2.5" fill="#ffffff" />
            
            {/* Label Tag */}
            <rect x="8" y="-22" width="112" height="15" fill="#ffffff" stroke="#000000" strokeWidth="1" />
            <text x="12" y="-11" fill="#000000" fontSize="9" fontWeight="bold" fontFamily="monospace">
              KIIT UNIVERSITY
            </text>
          </g>

          {/* Retro Location Marker 2: Transit Link */}
          <g 
            transform="translate(104, 82)"
            onClick={() => { playClickSound(); setActivePin('transit'); }}
            style={{ cursor: 'pointer' }}
          >
            <circle cx="0" cy="0" r="4.5" fill="#000080" stroke="#ffffff" strokeWidth="1.2" />
            <rect x="8" y="-9" width="118" height="15" fill="#ffffff" stroke="#000000" strokeWidth="1" />
            <text x="12" y="2" fill="#000000" fontSize="9" fontWeight="bold" fontFamily="monospace">
              JHARKHAND TRANSIT
            </text>
          </g>
        </svg>

        {/* Coordinate Readout Bar at Bottom of Map */}
        <div 
          style={{ 
            position: 'absolute', 
            bottom: 4, 
            left: 6, 
            fontSize: 9, 
            color: '#111', 
            background: 'rgba(255, 255, 255, 0.92)',
            border: '1px solid #808080',
            padding: '2px 6px',
            fontFamily: 'monospace'
          }}
        >
          COORD: 20.3533 N, 85.8166 E | ELEV: 45m
        </div>
      </div>

      {/* Map Control Buttons (90s Windows Style - No Emojis) */}
      <div style={{ display: 'flex', gap: 4, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <button 
            className="w95-btn" 
            style={{ fontSize: 10, padding: '2px 8px' }}
            onClick={() => { playClickSound(); setZoomLevel(prev => Math.min(2.4, +(prev + 0.2).toFixed(2))); }}
          >
            [+] Zoom In
          </button>
          <button 
            className="w95-btn" 
            style={{ fontSize: 10, padding: '2px 8px' }}
            onClick={() => { playClickSound(); setZoomLevel(prev => Math.max(0.8, +(prev - 0.2).toFixed(2))); }}
          >
            [-] Zoom Out
          </button>
          <button 
            className="w95-btn" 
            style={{ fontSize: 10, padding: '2px 8px' }}
            onClick={() => { playClickSound(); setZoomLevel(DEFAULT_ZOOM); }}
          >
            Reset
          </button>
        </div>

        <button 
          className="w95-btn" 
          style={{ fontSize: 10, padding: '2px 8px' }}
          onClick={() => { 
            playClickSound(); 
            setZoomLevel(DEFAULT_ZOOM); 
            setActivePin('kiit'); 
          }}
        >
          Recenter
        </button>
      </div>

      {/* Location Details Box */}
      <div 
        className="w95-box-sunken" 
        style={{ 
          background: '#d4d0c8', 
          padding: '8px', 
          fontSize: 11,
          lineHeight: 1.4,
          color: '#000'
        }}
      >
        {activePin === 'kiit' && (
          <div>
            <div style={{ fontWeight: 'bold', fontSize: 11, color: '#000080', marginBottom: 2 }}>
              PRIMARY LOCATION: KIIT University, Campus 15
            </div>
            <div style={{ fontSize: 10, color: '#222' }}>
              Bhubaneswar, Odisha, India (751024)<br />
              Department: Computer Science and Engineering<br />
              Status: Active Semester / Developer Workstation
            </div>
          </div>
        )}

        {activePin === 'transit' && (
          <div>
            <div style={{ fontWeight: 'bold', fontSize: 11, color: '#000080', marginBottom: 2 }}>
              REGIONAL TRANSIT: Jharkhand - Odisha Corridor
            </div>
            <div style={{ fontSize: 10, color: '#222' }}>
              Home Node: Jharkhand<br />
              Connectivity: Remote SDE Workstation & Hardware Prototyping
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
