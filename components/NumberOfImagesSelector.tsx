// Implements the UI component for selecting the number of images to generate.
import React from 'react';

interface NumberOfImagesSelectorProps {
  value: number;
  onChange: (value: number) => void;
  disabled: boolean;
}

const options = [1, 2, 4];

export const NumberOfImagesSelector: React.FC<NumberOfImagesSelectorProps> = ({ value, onChange, disabled }) => {
  return (
    <div>
      <label className="block text-base font-medium text-gray-300 mb-2">
        Number of Images
      </label>
      <div className="flex gap-2">
        {options.map(option => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            disabled={disabled}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors
              ${value === option 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};
