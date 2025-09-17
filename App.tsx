// Implements the main application component, state management, and UI structure.
import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ImageUploader } from './components/ImageUploader';
import { ImageDisplay } from './components/ImageDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorAlert } from './components/ErrorAlert';
import { NumberOfImagesSelector } from './components/NumberOfImagesSelector';
import { HistoryPanel } from './components/HistoryPanel';
import { useAuth } from './hooks/useAuth';
import { generateOrEditImage } from './services/geminiService';
import { addHistory, getHistory, deleteHistoryItem } from './services/firebaseService';
import type { ApiPart, HistoryItem } from './types';

const App: React.FC = () => {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [numberOfImages, setNumberOfImages] = useState<number>(1);
  const [resultParts, setResultParts] = useState<ApiPart[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Fetch history on user login
  useEffect(() => {
    if (user) {
      getHistory(user.uid).then(setHistory).catch(err => {
        console.error("Failed to fetch history:", err);
        setError("Could not load your history.");
      });
    } else {
      setHistory([]);
    }
  }, [user]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!prompt || isLoading || !user) {
      if (!user) setError("Please sign in to use the app.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultParts([]);

    try {
      const parts = await generateOrEditImage(prompt, imageFile, numberOfImages);
      setResultParts(parts);
      // Add to history
      const newHistoryItem = await addHistory(user.uid, prompt, parts);
      setHistory(prevHistory => [newHistoryItem, ...prevHistory]);

    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (file: File | null) => {
    setImageFile(file);
    // Reset results when a new image is uploaded/removed
    setResultParts([]);
    // Editing only produces one result, so we can reset this.
    // Generation has options, but editing does not.
    if (file) {
      setNumberOfImages(1);
    }
  };
  
  const handleSelectHistory = useCallback((item: HistoryItem) => {
    setPrompt(item.prompt);
    setResultParts(item.parts);
    
    // Check if the history item was an edit (has an image in prompt parts, which we don't store)
    // or a generation. For this simple app, we can't restore the original uploaded image.
    // So we'll clear the uploader.
    setImageFile(null);
  }, []);

  const handleDeleteHistory = useCallback(async (id: string) => {
    if (!user) return;
    try {
        await deleteHistoryItem(user.uid, id);
        setHistory(prev => prev.filter(item => item.id !== id));
    } catch(err) {
        console.error("Failed to delete history item:", err);
        setError("Could not delete the history item.");
    }
  }, [user]);

  const isGenerationMode = imageFile === null;

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Controls & History */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <PromptInput value={prompt} onChange={setPrompt} />
                    <ImageUploader onImageUpload={handleImageUpload} imageFile={imageFile} />
                    {isGenerationMode && (
                        <NumberOfImagesSelector value={numberOfImages} onChange={setNumberOfImages} disabled={isLoading} />
                    )}
                    <button
                        type="submit"
                        disabled={isLoading || !prompt || !user}
                        className="w-full flex justify-center items-center bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                    >
                        {isLoading ? <LoadingSpinner /> : (isGenerationMode ? 'Generate' : 'Edit Image')}
                    </button>
                </form>
            </div>
            {user && <HistoryPanel history={history} onSelect={handleSelectHistory} onDelete={handleDeleteHistory} />}
            {!user && (
                 <div className="text-center py-12 px-4 border-2 border-dashed border-gray-600 rounded-lg">
                    <p className="text-gray-400">Sign in to see your generation history.</p>
                </div>
            )}
          </div>
          
          {/* Right Column: Results */}
          <div className="lg:col-span-2">
             {error && <ErrorAlert message={error} />}
             {isLoading ? (
                 <div className="flex justify-center items-center h-full bg-gray-800 p-6 rounded-2xl shadow-lg min-h-[300px]">
                    <div className="text-center">
                        <LoadingSpinner large={true} />
                        <p className="mt-4 text-lg text-gray-400">AI is thinking...</p>
                    </div>
                 </div>
             ) : (
                <ImageDisplay parts={resultParts} />
             )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
