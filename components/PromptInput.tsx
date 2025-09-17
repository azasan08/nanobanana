
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange }) => (
  <div>
    <label htmlFor="prompt" className="block text-base font-medium text-gray-300 mb-2">
      Prompt
    </label>
    <textarea
      id="prompt"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., 'Make the sky a vibrant sunset' or 'A futuristic city at night'"
      rows={5}
      className="w-full bg-gray-700 text-gray-200 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-base"
    />
  </div>
);
