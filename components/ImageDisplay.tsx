// Implements the component for displaying generated image and text results.
import React, { useState } from 'react';
import type { ApiPart } from '../types';
import { ImageModal } from './ImageModal';

interface ImageDisplayProps {
  parts: ApiPart[];
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ parts }) => {
    const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);

    const images = parts.filter(p => p.inlineData);
    const textParts = parts.filter(p => p.text);

    if (parts.length === 0) {
        return (
            <div className="text-center py-12 px-4 border-2 border-dashed border-gray-600 rounded-lg">
                <p className="text-gray-400">Your generated images will appear here.</p>
            </div>
        );
    }
  
    const getImageUrl = (part: ApiPart): string => {
        if (!part.inlineData) return '';
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }

    return (
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-100 mb-4">Result</h2>
            
            {textParts.map((part, index) => (
                <p key={`text-${index}`} className="text-gray-300 mb-4 bg-gray-700/50 p-3 rounded-lg">{part.text}</p>
            ))}

            <div className={`grid gap-4 ${images.length > 1 ? 'grid-cols-2 md:grid-cols-2' : 'grid-cols-1'}`}>
                {images.map((part, index) => (
                   <div key={`image-${index}`} className="relative group cursor-pointer" onClick={() => setSelectedImageUrl(getImageUrl(part))}>
                        <img 
                            src={getImageUrl(part)} 
                            alt={`Generated content ${index + 1}`} 
                            className="w-full h-auto object-cover rounded-lg shadow-md"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                        </div>
                   </div>
                ))}
            </div>
            
            {selectedImageUrl && <ImageModal imageUrl={selectedImageUrl} onClose={() => setSelectedImageUrl(null)} />}
        </div>
    );
};
