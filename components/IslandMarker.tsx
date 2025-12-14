import React from 'react';
import { motion } from 'framer-motion';
import { ISLAND_PATHS } from '../constants';
import { PlanetConfig } from '../types';

interface IslandMarkerProps {
  planet: PlanetConfig;
  onClick: (planet: PlanetConfig) => void;
  isSelected: boolean;
}

export const IslandMarker: React.FC<IslandMarkerProps> = ({ planet, onClick, isSelected }) => {
  const path = ISLAND_PATHS[planet.id] || ISLAND_PATHS.default;

  return (
    <motion.g
      onClick={() => onClick(planet)}
      className="cursor-pointer group"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: planet.scale }}
      transition={{ duration: 0.5, delay: Math.random() * 0.5 }}
      whileHover={{ scale: planet.scale * 1.1 }}
    >
        {/* Glow effect for selected */}
        {isSelected && (
            <motion.circle
                cx="50"
                cy="50"
                r="60"
                fill={planet.accentColor}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                exit={{ opacity: 0 }}
                filter="url(#glow)"
            />
        )}

      {/* Shadow/Water Reflection */}
      <path
        d={path}
        fill="rgba(0,0,0,0.3)"
        transform="translate(4, 4)"
      />

      {/* Main Island Shape */}
      <path
        d={path}
        fill={planet.baseColor}
        stroke={isSelected ? '#fff' : planet.accentColor}
        strokeWidth={isSelected ? 3 : 1}
        className="transition-colors duration-300"
        filter="url(#paper-texture)"
      />
      
      {/* Label */}
      <text
        x="50"
        y="120"
        textAnchor="middle"
        className={`text-[10px] font-fantasy fill-slate-300 pointer-events-none transition-all duration-300 ${isSelected ? 'font-bold fill-white scale-125' : 'opacity-70 group-hover:opacity-100'}`}
        style={{ textShadow: '1px 1px 2px black' }}
      >
        {planet.name}
      </text>
    </motion.g>
  );
};
