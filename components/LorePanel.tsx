import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map, Skull, Trees, Sparkles, BookOpen } from 'lucide-react';
import { PlanetConfig, IslandLore } from '../types';
import { fetchIslandLore } from '../services/geminiService';

interface LorePanelProps {
  planet: PlanetConfig | null;
  onClose: () => void;
  cache: Record<string, IslandLore>;
  onCacheUpdate: (id: string, lore: IslandLore) => void;
}

export const LorePanel: React.FC<LorePanelProps> = ({ planet, onClose, cache, onCacheUpdate }) => {
  const [loading, setLoading] = useState(false);
  const [lore, setLore] = useState<IslandLore | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (planet) {
      if (cache[planet.id]) {
        setLore(cache[planet.id]);
        setLoading(false);
      } else {
        setLoading(true);
        setLore(null);
        fetchIslandLore(planet.name, planet.scientificSummary)
          .then((data) => {
            setLore(data);
            onCacheUpdate(planet.id, data);
          })
          .catch(() => setLoading(false))
          .finally(() => setLoading(false));
      }
    }
  }, [planet, cache, onCacheUpdate]);

  if (!planet) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#1e293b] border-l border-slate-700 shadow-2xl z-50 flex flex-col font-serif"
      >
        {/* Header */}
        <div className="relative h-48 bg-slate-900 flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 opacity-30" style={{backgroundColor: planet.baseColor}}></div>
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50"></div>
             
             <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-black/30 rounded-full hover:bg-black/50 text-white transition-colors"
             >
                 <X size={24} />
             </button>

             <div className="text-center z-10 p-4">
                 <h2 className="text-3xl font-fantasy font-bold text-white mb-1 tracking-wider">{lore?.fantasyName || planet.name}</h2>
                 <p className="text-slate-300 italic text-sm">Target: {planet.name}</p>
             </div>
        </div>

        {/* Content Scrollable */}
        <div ref={containerRef} className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-200 scrollbar-hide">
            
            {loading ? (
                <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-700 rounded w-full"></div>
                    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                    <div className="h-32 bg-slate-700 rounded w-full mt-6"></div>
                </div>
            ) : lore ? (
                <>
                    {/* Main Description */}
                    <div className="prose prose-invert">
                        <p className="leading-relaxed text-lg border-l-4 pl-4" style={{borderColor: planet.accentColor}}>
                            {lore.description}
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                            <div className="flex items-center text-emerald-400 mb-1">
                                <Trees size={16} className="mr-2" />
                                <span className="text-xs uppercase font-bold tracking-widest">Biome</span>
                            </div>
                            <p className="text-sm font-semibold">{lore.biome}</p>
                        </div>
                        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                            <div className="flex items-center text-rose-400 mb-1">
                                <Skull size={16} className="mr-2" />
                                <span className="text-xs uppercase font-bold tracking-widest">Danger</span>
                            </div>
                            <p className="text-sm font-semibold">{lore.dangerLevel}</p>
                        </div>
                    </div>

                    {/* Inhabitants */}
                    <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center text-amber-400 mb-2">
                            <Sparkles size={18} className="mr-2" />
                            <h3 className="font-fantasy text-lg">Inhabitants</h3>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{lore.inhabitants}</p>
                    </div>

                    {/* Mystery */}
                    <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                        <div className="flex items-center text-purple-400 mb-2">
                            <BookOpen size={18} className="mr-2" />
                            <h3 className="font-fantasy text-lg">Local Legend</h3>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed italic">"{lore.mystery}"</p>
                    </div>

                     {/* Real Science Footnote */}
                     <div className="pt-6 border-t border-slate-700 mt-4 opacity-60">
                         <h4 className="text-xs uppercase font-bold text-slate-500 mb-1">Scientific Data</h4>
                         <p className="text-xs text-slate-400">{planet.scientificSummary}</p>
                     </div>
                </>
            ) : null}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
