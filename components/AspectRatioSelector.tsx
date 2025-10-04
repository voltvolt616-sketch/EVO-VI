import React from 'react';
import type { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  selected: AspectRatio;
  onChange: (value: AspectRatio) => void;
}

const ratios: { value: AspectRatio; label: string }[] = [
  { value: '1:1', label: '1:1 (Square)' },
  { value: '4:5', label: '4:5 (Portrait)' },
  { value: '3:2', label: '3:2 (Landscape)' },
  { value: '2:1', label: '2:1 (Wide)' },
];

const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ selected, onChange }) => {
  return (
    <div>
      <label className="block text-lg font-medium text-green-300 mb-3 font-mono">Aspect Ratio</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {ratios.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onChange(value)}
            className={`px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-green-400 ${
              selected === value
                ? 'bg-green-500 text-black shadow-lg'
                : 'bg-gray-800 text-green-300 hover:bg-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AspectRatioSelector;
