import React from 'react';
import { X, Download, Copy } from 'lucide-react';
import { Palette } from '../../types/palette';
import { hexToRgb, getLuminance, getTextColor, copyToClipboard } from '../../utils/colorUtils';

interface ContextVisualizerProps {
  palette: Palette | null;
  onClose: () => void;
  onExport: () => void;
}

export const ContextVisualizer: React.FC<ContextVisualizerProps> = ({ palette, onClose, onExport }) => {
  if (!palette) return null;

  const sortedByLuminance = [...palette.colors].sort((a, b) => getLuminance(a) - getLuminance(b));
  const avgLuminance = palette.colors.reduce((acc, c) => acc + getLuminance(c), 0) / 4;
  
  const exportCSS = () => {
    const css = `:root {
  --color-primary: ${palette.colors[0]};
  --color-secondary: ${palette.colors[1]};
  --color-accent: ${palette.colors[2]};
  --color-highlight: ${palette.colors[3]};
}`;
    copyToClipboard(css);
    onExport();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-6 animate-fade-in overflow-hidden h-screen">
      <div className="w-full max-w-4xl bg-gray-50 dark:bg-gray-900 rounded-3xl shadow-2xl relative flex flex-col max-h-[90vh] border border-gray-200 dark:border-gray-700 animate-slide-up-modal">
        
        <div className="h-16 flex items-center justify-between px-6 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 shrink-0 rounded-t-3xl">
           <div className="flex items-center gap-4">
             <div className="flex -space-x-2 group cursor-default">
                {palette.colors.map((c, i) => (
                    <div 
                        key={i} 
                        className="w-6 h-6 rounded-full border border-white transform transition-transform duration-300 group-hover:translate-x-1" 
                        style={{backgroundColor: c}} 
                    />
                ))}
             </div>
             <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-600"></div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white leading-tight">颜色信息</h3>
                </div>
           </div>
           
           <div className="flex items-center gap-3">
             <button 
              onClick={exportCSS} 
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors dark:text-gray-200 active:scale-95 group"
            >
               <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" /> 
               复制 CSS
             </button>
             <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors active:scale-90">
                   <X size={24} className="text-gray-500" />
               </button>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
            
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{palette.name}</h2>
                <p className="text-gray-500 dark:text-gray-400">包含 {palette.colors.length} 种颜色</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {palette.colors.map((color, index) => {
                    const rgb = hexToRgb(color);
                    const luminance = getLuminance(color);
                    const textColor = getTextColor(color);
                    
                    return (
                        <div 
                            key={index}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            style={{ backgroundColor: color }}
                        >
                            <div className="h-32 flex items-center justify-center">
                                <div 
                                    className="w-20 h-20 rounded-xl shadow-lg flex items-center justify-center text-2xl font-bold"
                                    style={{ 
                                        backgroundColor: `${textColor}20`,
                                        color: textColor 
                                    }}
                                >
                                    {index + 1}
                                </div>
                            </div>
                            
                            <div className="p-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
                                <div className="space-y-3">
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">HEX</div>
                                        <div className="font-mono text-lg font-bold text-gray-900 dark:text-white">{color.toUpperCase()}</div>
                                    </div>
                                    
                                    {rgb && (
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">RGB</div>
                                            <div className="font-mono text-sm text-gray-700 dark:text-gray-300">
                                                rgb({rgb.r}, {rgb.g}, {rgb.b})
                                            </div>
                                        </div>
                                    )}
                                    
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">亮度</div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                                                    style={{ width: `${luminance * 100}%` }}
                                                ></div>
                                            </div>
                                            <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                {Math.round(luminance * 100)}%
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <button
                                        onClick={() => {
                                            copyToClipboard(color);
                                            onExport();
                                        }}
                                        className="w-full py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all flex items-center justify-center gap-2"
                                    >
                                        <Copy size={14} />
                                        复制颜色
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Copy size={18} />
                    颜色排序（按亮度）
                </h3>
                <div className="flex items-center gap-2">
                    {sortedByLuminance.map((color, index) => (
                        <div
                            key={index}
                            className="flex-1 h-12 rounded-lg shadow-md hover:scale-110 transition-transform cursor-pointer"
                            style={{ backgroundColor: color }}
                            title={`${color.toUpperCase()} - 亮度：${Math.round(getLuminance(color) * 100)}%`}
                        ></div>
                    ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                    从左到右：最暗 → 最亮
                </p>
            </div>

            <div className="bg-gray-900 dark:bg-black rounded-2xl p-6 overflow-x-auto mb-4">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Download size={18} />
                    CSS 变量
                </h3>
                <pre className="text-sm text-gray-300 font-mono">
{`:root {
  --color-1: ${palette.colors[0]};
  --color-2: ${palette.colors[1]};
  --color-3: ${palette.colors[2]};
  --color-4: ${palette.colors[3]};
}`}
                </pre>
                <button
                    onClick={exportCSS}
                    className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                >
                    <Copy size={14} />
                    复制全部
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
