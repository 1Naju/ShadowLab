import React from 'react';

interface LightSourceProps {
  value: string;
  onChange: (value: string) => void;
}

export const LightSource: React.FC<LightSourceProps> = ({ value, onChange }) => {
  const directions = [
    { id: 'top-left', label: '↖' },
    { id: 'top', label: '↑' },
    { id: 'top-right', label: '↗' },
    { id: 'left', label: '←' },
    { id: 'center', label: '•', disabled: true },
    { id: 'right', label: '→' },
    { id: 'bottom-left', label: '↙' },
    { id: 'bottom', label: '↓' },
    { id: 'bottom-right', label: '↘' },
  ];

  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="text-sm font-bold text-gray-600 uppercase tracking-wider px-1">Fonte de luz</label>
      <div className="grid grid-cols-3 gap-2 w-32 mx-auto">
        {directions.map((dir) => (
          <button
            key={dir.id}
            disabled={dir.disabled}
            onClick={() => onChange(dir.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-all duration-200 ${
              dir.disabled 
                ? 'bg-transparent text-gray-300 cursor-default' 
                : value === dir.id
                  ? 'bg-gray-600 text-white shadow-lg scale-90'
                  : 'bg-gray-200 text-gray-500 hover:bg-gray-300 shadow-sm'
            }`}
          >
            {dir.label}
          </button>
        ))}
      </div>
    </div>
  );
};
