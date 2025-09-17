import React from 'react';
import type { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
}

const HistoryCard: React.FC<{ item: HistoryItem, onSelect: () => void, onDelete: () => void }> = ({ item, onSelect, onDelete }) => {
    const thumbnailPart = item.parts.find(p => p.inlineData);
    const thumbnailUrl = thumbnailPart ? `data:${thumbnailPart.inlineData.mimeType};base64,${thumbnailPart.inlineData.data}` : null;
    const date = new Date(item.createdAt.seconds * 1000).toLocaleString();

    return (
        <div className="bg-gray-700 rounded-lg p-4 flex gap-4 items-center group relative">
            {thumbnailUrl ? (
                <img src={thumbnailUrl} alt="History thumbnail" className="w-20 h-20 rounded-md object-cover flex-shrink-0" />
            ) : (
                <div className="w-20 h-20 rounded-md bg-gray-600 flex items-center justify-center text-gray-400 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                </div>
            )}
            <div className="flex-grow overflow-hidden">
                <p className="text-base font-medium text-gray-200 truncate">{item.prompt}</p>
                <p className="text-sm text-gray-400 mt-1">{date}</p>
                <button onClick={onSelect} className="text-sm text-indigo-400 hover:underline mt-2">View</button>
            </div>
             <button
                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Delete history item"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
        </div>
    )
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onDelete }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold text-gray-100 mb-4">History</h2>
      {history.length > 0 ? (
        <div className="space-y-4 max-h-[32rem] overflow-y-auto pr-2">
            {history.map(item => (
                <HistoryCard key={item.id} item={item} onSelect={() => onSelect(item)} onDelete={() => onDelete(item.id)} />
            ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 border-2 border-dashed border-gray-600 rounded-lg">
            <p className="text-gray-400">Your generation history will appear here once you create something.</p>
        </div>
      )}
    </div>
  );
};
