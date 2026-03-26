import React from 'react';
import { X, Download, Copy } from 'lucide-react';
import { getTextColor, copyToClipboard } from '../utils/colorUtils';

interface ExportModalProps {
  isOpen: boolean;
  colors: string[] | null;
  onClose: () => void;
  onCopy: (color: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, colors, onClose, onCopy }) => {
  if (!isOpen || !colors) return null;

  const cssCode = colors.map((c, i) => `--color-${i + 1}: ${c};`).join('\n');
  const scssCode = colors.map((c, i) => `$color-${i + 1}: ${c};`).join('\n');
  const jsonCode = JSON.stringify(colors, null, 2);

  const handleCopy = (text: string) => {
    copyToClipboard(text);
    onCopy(text);
  };

  const handleDownload = () => {
    const content = `/* Color Palette */\n${cssCode}\n\n/* SCSS Variables */\n${scssCode}\n\n/* JSON */\n${jsonCode}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'palette.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden animate-slide-down">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Export Palette</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-4 gap-2 mb-6">
            {colors.map((color, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                style={{ backgroundColor: color }}
                onClick={() => handleCopy(color)}
              >
                <span
                  className="text-xs font-mono font-medium"
                  style={{ color: getTextColor(color) }}
                >
                  {color}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">CSS</label>
                <button
                  onClick={() => handleCopy(cssCode)}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Copy size={14} className="text-gray-500" />
                </button>
              </div>
              <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs overflow-x-auto">
                {cssCode}
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">SCSS</label>
                <button
                  onClick={() => handleCopy(scssCode)}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Copy size={14} className="text-gray-500" />
                </button>
              </div>
              <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs overflow-x-auto">
                {scssCode}
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">JSON</label>
                <button
                  onClick={() => handleCopy(jsonCode)}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <Copy size={14} className="text-gray-500" />
                </button>
              </div>
              <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs overflow-x-auto">
                {jsonCode}
              </pre>
            </div>
          </div>

          <button
            onClick={handleDownload}
            className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
          >
            <Download size={18} />
            Download Palette
          </button>
        </div>
      </div>
    </div>
  );
};
