import React, { useState, useCallback, useRef, useEffect } from 'react';

interface ImageUploaderProps {
  onImageUpload: (file: File | null) => void;
  imageFile: File | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imageFile }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // If the parent component clears the file, update the preview
    if (!imageFile) {
        setPreview(null);
        setFileName(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }
  }, [imageFile]);

  const processFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
          setFileName(file.name);
          onImageUpload(file);
        };
        reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [processFile]);

  const handleRemoveImage = useCallback(() => {
    onImageUpload(null);
  }, [onImageUpload]);

  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDragEnter = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  }, []);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    const files = event.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, [processFile]);


  return (
    <div>
      <label className="block text-base font-medium text-gray-300 mb-2">
        Upload Image (Optional)
      </label>
      <div
        onClick={handleAreaClick}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`mt-1 flex justify-center px-6 pt-10 pb-10 border-2 border-dashed rounded-md cursor-pointer transition-colors ${
          isDragging ? 'border-indigo-500 bg-gray-700/50' : 'border-gray-600 hover:border-indigo-500'
        }`}
      >
        <div className="space-y-1 text-center">
          {preview ? (
            <div className="relative group">
              <img src={preview} alt="Preview" className="mx-auto h-32 w-auto rounded-lg object-cover" />
              <button
                onClick={(e) => { e.stopPropagation(); handleRemoveImage(); }}
                className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-600 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <p className="text-sm text-gray-400 mt-2 truncate max-w-xs">{fileName}</p>
            </div>
          ) : (
            <>
              <svg className="mx-auto h-16 w-16 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex text-base text-gray-500">
                <p className="pl-1">Click or drag & drop to upload</p>
                <input ref={fileInputRef} id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
              </div>
              <p className="text-sm text-gray-600">PNG, JPG, WEBP</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
