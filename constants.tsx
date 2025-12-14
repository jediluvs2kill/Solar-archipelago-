import { PlanetConfig } from './types';

// Map coordinate system: 1000x1000 viewBox
export const PLANET_DATA: PlanetConfig[] = [
  {
    id: 'sun',
    name: 'The Sun',
    x: 100,
    y: 100,
    scale: 2.5,
    baseColor: '#fbbf24', // Amber 400
    accentColor: '#b45309', // Amber 700
    scientificSummary: 'The star around which the earth orbits.',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    x: 220,
    y: 180,
    scale: 0.6,
    baseColor: '#94a3b8', // Slate 400
    accentColor: '#475569', // Slate 600
    scientificSummary: 'The smallest planet in the Solar System and the closest to the Sun.',
  },
  {
    id: 'venus',
    name: 'Venus',
    x: 320,
    y: 280,
    scale: 0.9,
    baseColor: '#fde047', // Yellow 300
    accentColor: '#ea580c', // Orange 600
    scientificSummary: 'Second planet from the Sun. It has the hottest planetary surface in the solar system.',
  },
  {
    id: 'earth',
    name: 'Earth',
    x: 450,
    y: 400,
    scale: 1,
    baseColor: '#4ade80', // Green 400
    accentColor: '#2563eb', // Blue 600
    scientificSummary: 'Third planet from the Sun and the only astronomical object known to harbor life.',
  },
  {
    id: 'mars',
    name: 'Mars',
    x: 600,
    y: 350,
    scale: 0.7,
    baseColor: '#ef4444', // Red 500
    accentColor: '#7f1d1d', // Red 900
    scientificSummary: 'Fourth planet from the Sun and the second-smallest planet. Known as the Red Planet.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    x: 750,
    y: 600,
    scale: 2.0,
    baseColor: '#d97706', // Amber 600
    accentColor: '#78350f', // Amber 900
    scientificSummary: 'Fifth planet from the Sun and the largest in the Solar System.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    x: 500,
    y: 750,
    scale: 1.8,
    baseColor: '#fcd34d', // Amber 300
    accentColor: '#d97706', // Amber 600
    scientificSummary: 'Sixth planet from the Sun and the second-largest in the Solar System, famous for its rings.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    x: 250,
    y: 800,
    scale: 1.2,
    baseColor: '#22d3ee', // Cyan 400
    accentColor: '#0891b2', // Cyan 600
    scientificSummary: 'Seventh planet from the Sun. It has the third-largest planetary radius.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    x: 100,
    y: 650,
    scale: 1.2,
    baseColor: '#3b82f6', // Blue 500
    accentColor: '#1e3a8a', // Blue 900
    scientificSummary: 'Eighth and farthest-known Solar planet from the Sun.',
  },
  {
    id: 'pluto',
    name: 'Pluto',
    x: 850,
    y: 150,
    scale: 0.4,
    baseColor: '#cbd5e1', // Slate 300
    accentColor: '#64748b', // Slate 500
    scientificSummary: 'A dwarf planet in the Kuiper belt, a ring of bodies beyond the orbit of Neptune.',
  }
];

export const ISLAND_PATHS: Record<string, string> = {
  default: "M50 0 C80 0 100 20 100 50 C100 80 80 100 50 100 C20 100 0 80 0 50 C0 20 20 0 50 0 Z",
  sun: "M50,5 C75,5 95,25 95,50 C95,75 75,95 50,95 C25,95 5,75 5,50 C5,25 25,5 50,5 Z M50,0 L55,15 L70,5 L65,20 L85,15 L70,30 L90,35 L75,45 L95,50 L75,55 L90,65 L70,70 L85,85 L65,80 L55,95 L50,80 L45,95 L35,80 L15,85 L30,70 L10,65 L25,55 L5,50 L25,45 L10,35 L30,30 L15,15 L35,20 L30,5 Z", // Spiky sun
  mercury: "M40,10 Q60,5 70,25 T80,50 Q85,70 60,85 T25,75 Q5,55 15,30 T40,10 Z", // Small jagged
  venus: "M30,15 Q60,0 80,30 T85,60 Q70,95 40,85 T10,55 Q5,25 30,15 Z", // Cloud-like blob
  earth: "M50,5 Q80,5 90,35 T75,75 Q50,95 25,75 T10,35 Q20,5 50,5 M60,30 Q70,25 65,40 T55,45 Z M30,50 Q40,45 45,60 T35,70 Z", // Continents
  mars: "M45,10 L65,15 L85,35 L75,75 L45,90 L15,70 L10,35 L30,15 Z", // Angular, rocky
  jupiter: "M50,2 C85,2 98,30 98,50 C98,70 85,98 50,98 C15,98 2,70 2,50 C2,30 15,2 50,2 M10,30 Q50,40 90,30 M10,50 Q50,60 90,50 M10,70 Q50,80 90,70", // Banded giant
  saturn: "M50,15 C75,15 90,35 90,50 C90,65 75,85 50,85 C25,85 10,65 10,50 C10,35 25,15 50,15 M0,50 Q50,10 100,50 Q50,90 0,50", // With ring
  uranus: "M50,10 C75,10 90,30 90,50 C90,70 75,90 50,90 C25,90 10,70 10,50 C10,30 25,10 50,10 M50,10 L50,90 M10,50 L90,50", // Crosshair/icy
  neptune: "M35,10 Q65,0 85,25 T90,60 Q75,95 45,90 T10,60 Q5,25 35,10 M60,25 Q70,40 60,55", // Stormy spot
  pluto: "M40,20 Q50,15 60,20 T70,40 T60,60 Q50,85 40,60 T30,40 T40,20 Z" // Heart shape hint
};
