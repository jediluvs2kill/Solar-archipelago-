import React from 'react';
import { PLANET_DATA } from '../constants';
import { PlanetConfig } from '../types';
import { IslandMarker } from './IslandMarker';

interface MapCanvasProps {
  onSelectPlanet: (planet: PlanetConfig) => void;
  selectedPlanetId: string | null;
}

export const MapCanvas: React.FC<MapCanvasProps> = ({ onSelectPlanet, selectedPlanetId }) => {
  return (
    <div className="w-full h-full overflow-hidden bg-[#0f172a] relative">
      {/* Background Texture - simple CSS pattern for "Aether Sea" */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: `radial-gradient(circle, #334155 1px, transparent 1px)`,
             backgroundSize: '30px 30px'
           }}>
      </div>
      
      {/* Decorative compass rose or background elements could go here */}

      <svg
        viewBox="0 0 1000 1000"
        className="w-full h-full object-contain cursor-grab active:cursor-grabbing"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="15" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="paper-texture">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
            <feDiffuseLighting in="noise" lightingColor="#fff" surfaceScale="2">
              <feDistantLight azimuth="45" elevation="60" />
            </feDiffuseLighting>
            <feComposite operator="in" in2="SourceGraphic" />
            <feBlend mode="multiply" in2="SourceGraphic" />
          </filter>
        </defs>

        {/* Connection Lines (Trade Routes) */}
        <g className="opacity-20 stroke-slate-500 stroke-dashed" strokeDasharray="5,5">
           {PLANET_DATA.map((planet, index) => {
               if (index === 0) return null;
               const prev = PLANET_DATA[index - 1];
               // Draw curve to previous
               return (
                   <path 
                     key={`route-${planet.id}`}
                     d={`M${prev.x + 50},${prev.y + 50} Q${(prev.x + planet.x)/2 + 50},${(prev.y + planet.y)/2 - 100} ${planet.x + 50},${planet.y + 50}`}
                     fill="none"
                     strokeWidth="2"
                   />
               )
           })}
        </g>

        {PLANET_DATA.map((planet) => (
          <g key={planet.id} transform={`translate(${planet.x}, ${planet.y})`}>
            <IslandMarker
              planet={planet}
              onClick={onSelectPlanet}
              isSelected={selectedPlanetId === planet.id}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
