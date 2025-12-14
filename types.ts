export interface PlanetConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  scale: number;
  baseColor: string;
  accentColor: string;
  scientificSummary: string;
}

export interface IslandLore {
  fantasyName: string;
  description: string;
  biome: string;
  inhabitants: string;
  mystery: string;
  dangerLevel: string;
}

export interface LoreCache {
  [key: string]: IslandLore;
}
