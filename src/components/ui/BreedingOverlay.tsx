import React from 'react';
import { Dna } from 'lucide-react';
import { BreedingData } from '../../types/palette';

interface BreedingOverlayProps {
  data: BreedingData;
}

export const BreedingOverlay: React.FC<BreedingOverlayProps> = ({ data }) => {
  const { parent1, parent2, child, stage } = data;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center overflow-hidden h-screen">
      {stage === 'mixing' && (
        <div className="relative flex flex-col items-center justify-center w-full h-full">
          <div className="absolute top-1/4 text-white/60 font-mono text-lg tracking-widest animate-pulse mb-8">融合基因中...</div>
          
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
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[800px] h-[800px] rounded-full bg-white/10 blur-[100px] animate-ping-slow"></div>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-16 tracking-tighter animate-slide-down drop-shadow-2xl text-center px-4">
            新物种 <br className="hidden sm:block"/><span className="sm:ml-3 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">已发现</span>
          </h2>
          
          <div className="transform scale-125 animate-card-pop p-2 rounded-3xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl">
            <div className="w-80 h-96 rounded-2xl overflow-hidden flex flex-col bg-gray-900">
              <div className="h-2/3 flex w-full">
                {child.colors.map((c, i) => (
                  <div key={i} className="h-full flex-1" style={{ backgroundColor: c }}></div>
                ))}
              </div>
              <div className="h-1/3 p-6 bg-white dark:bg-gray-800 flex flex-col justify-center items-center text-center">
                <div className="text-xs font-bold text-indigo-500 tracking-wider uppercase mb-2">融彩调色板</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{child.name}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
