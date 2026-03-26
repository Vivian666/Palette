import React from 'react';
import { Dna, Check } from 'lucide-react';
import { BreedingData } from '../types/palette';

interface BreedingOverlayProps {
  data: BreedingData;
  onComplete: () => void;
}

export const BreedingOverlay: React.FC<BreedingOverlayProps> = ({ data, onComplete }) => {
  const { parent1, parent2, child, stage } = data;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center overflow-hidden h-screen">
      {stage === 'mixing' && (
        <div className="relative flex flex-col items-center justify-center w-full h-full">
          <div className="absolute top-1/4 text-white/60 font-mono text-lg tracking-widest animate-pulse mb-8">
            Breeding Genes...
          </div>

          <div className="relative flex items-center justify-center h-64 w-64">
            <div className="absolute inset-0 animate-spin-slow-custom flex items-center justify-center">
              <div
                className="absolute -top-12 animate-float w-32 h-32 rounded-full blur-md opacity-80 mix-blend-screen"
                style={{ background: `linear-gradient(45deg, ${parent1.colors[0]}, ${parent1.colors[2]})` }}
              ></div>
              <div
                className="absolute -bottom-12 animate-float-reverse w-32 h-32 rounded-full blur-md opacity-80 mix-blend-screen"
                style={{ background: `linear-gradient(45deg, ${parent2.colors[0]}, ${parent2.colors[2]})` }}
              ></div>
            </div>

            <div className="z-10 animate-pulse-fast text-white">
              <Dna size={80} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      )}

      {stage === 'revealing' && (
        <div className="flex flex-col items-center justify-center w-full h-full relative animate-explode-reveal">
          <div className="text-white/60 font-mono text-lg tracking-widest mb-8 animate-pulse">
            New Palette Created!
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 animate-ping-slow">
              <div
                className="w-64 h-64 rounded-full opacity-30"
                style={{ background: `linear-gradient(45deg, ${child.colors[0]}, ${child.colors[1]}, ${child.colors[2]}, ${child.colors[3]})` }}
              ></div>
            </div>
            <div
              className="relative w-64 h-64 rounded-3xl shadow-2xl overflow-hidden border-4 border-white/20"
              style={{ background: `linear-gradient(135deg, ${child.colors[0]}, ${child.colors[1]}, ${child.colors[2]}, ${child.colors[3]})` }}
            >
              <div className="absolute inset-0 bg-white/10 animate-shimmer"></div>
            </div>
          </div>

          <h2 className="text-white text-3xl font-bold mb-2">{child.name}</h2>
          <div className="flex gap-2 mb-8">
            {child.colors.map((color, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-xl shadow-lg border-2 border-white/30 animate-color-pop"
                style={{ backgroundColor: color, animationDelay: `${i * 100}ms` }}
              ></div>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={onComplete}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
            >
              <Check size={20} />
              Add to Collection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
