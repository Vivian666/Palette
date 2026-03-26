import React, { useState } from 'react';
import { X, Palette, Plus } from 'lucide-react';
import { Palette as PaletteType } from '../../types/palette';

interface CreateModalProps {
  onClose: () => void;
  onCreate: (palette: PaletteType) => void;
}

export const CreateModal: React.FC<CreateModalProps> = ({ onClose, onCreate }) => {
  const [colors, setColors] = useState<string[]>(['#000000', '#444444', '#888888', '#CCCCCC']);
  const [name, setName] = useState<string>('');

  const handleColorChange = (index: number, value: string) => {
    const newColors = [...colors];
    newColors[index] = value;
    setColors(newColors);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name) return;
    onCreate({
      id: Date.now().toString(),
      name,
      colors,
      likes: 0,
      tags: ['custom']
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in-scale h-screen">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 w-full max-w-md shadow-2xl border border-gray-200 dark:border-gray-700 transform transition-all max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold dark:text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Palette className="text-white" size={20} />
            </div>
            创建调色板
          </h2>
          <button 
            onClick={onClose} 
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300"
          >
            <X className="text-gray-500" size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">调色板名称</label>
            <input 
              type="text" 
              required
              placeholder="例如：日落氛围"
              className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700/50 dark:text-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-lg font-medium bg-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wider">颜色</label>
            <div className="grid grid-cols-4 gap-4">
              {colors.map((color, i) => (
                <div key={i} className="flex flex-col gap-3 group">
                  <div className="aspect-square w-full rounded-2xl shadow-lg overflow-hidden relative border-4 border-white dark:border-gray-600 group-hover:border-indigo-400 transition-all duration-300 ring-4 ring-transparent group-hover:ring-indigo-200 dark:group-hover:ring-indigo-900/50 cursor-pointer transform group-hover:scale-105 group-hover:-translate-y-1">
                    <input 
                      type="color" 
                      value={color}
                      onChange={(e) => handleColorChange(i, e.target.value)}
                      className="absolute inset-0 w-[200%] h-[200%] -top-[50%] -left-[50%] cursor-pointer p-0 border-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                  </div>
                  <input 
                    type="text" 
                    value={color}
                    onChange={(e) => handleColorChange(i, e.target.value)}
                    className="text-xs w-full text-center uppercase border-2 rounded-xl py-2 dark:bg-gray-700/50 dark:border-gray-600 dark:text-gray-300 font-mono tracking-wider font-semibold focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                    maxLength={7}
                  />
                </div>
              ))}
            </div>
          </div>
          <button 
            type="submit" 
            className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
          >
            <Plus size={20} /> 创建调色板
          </button>
        </form>
      </div>
    </div>
  );
};
