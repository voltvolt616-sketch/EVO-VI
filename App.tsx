import React, { useState, useCallback, useEffect } from 'react';
import ImageUploader from './components/ImageUploader';
import AspectRatioSelector from './components/AspectRatioSelector';
import ResultDisplay from './components/ResultDisplay';
import EditDialog from './components/EditDialog';
import HistoryGallery from './components/HistoryGallery';
import Spinner from './components/Spinner';
import type { UploadedFile, AspectRatio, GeneratedImage } from './types';
import { generateImage, editImage } from './services/geminiService';

const App: React.FC = () => {
  const [designFile, setDesignFile] = useState<UploadedFile | null>(null);
  const [productFile, setProductFile] = useState<UploadedFile | null>(null);
  const [logoFile, setLogoFile] = useState<UploadedFile | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    if (currentResult) {
      setIsEditDialogOpen(true);
    }
  }, [currentResult]);

  const canGenerate = designFile && productFile && logoFile;

  const handleGenerate = async () => {
    if (!canGenerate) return;
    setIsLoading(true);
    setError(null);
    setCurrentResult(null);
    try {
      const resultSrc = await generateImage(designFile, productFile, logoFile, aspectRatio);
      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        src: resultSrc,
        prompt: "Initial generation",
        aspectRatio: aspectRatio,
      };
      setCurrentResult(newImage);
      setHistory(prev => [newImage, ...prev]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleEditSubmit = async (prompt: string) => {
    if (!currentResult) return;
    setIsEditing(true);
    setError(null);
    try {
        const editedSrc = await editImage(currentResult.src, prompt);
        const editedImage: GeneratedImage = {
            ...currentResult,
            id: new Date().toISOString(),
            src: editedSrc,
            prompt: prompt,
        };
        setCurrentResult(editedImage);
        // Update the history. Find the original and replace it, or add new.
        setHistory(prev => [editedImage, ...prev.filter(img => img.id !== currentResult.id)]);
        setIsEditDialogOpen(false);
    } catch (err) {
        console.error(err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred during editing.');
    } finally {
        setIsEditing(false);
    }
  };

  const handleSelectFromHistory = (image: GeneratedImage) => {
    setCurrentResult(image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-green-400 font-mono tracking-wider">AI Product Stylizer</h1>
          <p className="mt-4 text-lg text-gray-400">Generate professional product photos in seconds.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 bg-gray-900/50 border border-green-900 rounded-xl p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ImageUploader id="design-upload" label="التصميم (Design)" onFileChange={setDesignFile} />
                <ImageUploader id="product-upload" label="صورتك (Product)" onFileChange={setProductFile} />
                <ImageUploader id="logo-upload" label="لوجو (Logo)" onFileChange={setLogoFile} />
            </div>
            
            <AspectRatioSelector selected={aspectRatio} onChange={setAspectRatio} />
            
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isLoading}
              className="w-full py-4 px-6 bg-green-500 text-black text-lg font-bold rounded-lg hover:bg-green-400 transition-all duration-300 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center justify-center shadow-[0_0_15px_rgba(74,222,128,0.4)] hover:shadow-[0_0_25px_rgba(74,222,128,0.6)]"
            >
              {isLoading ? 'Generating...' : 'إنشاء الصورة (Generate Image)'}
            </button>
          </div>
          
          <div className="w-full min-h-[30rem] flex items-center justify-center">
            {isLoading && <Spinner message="Generating image..." />}
            {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-lg border border-red-700">{error}</div>}
            {currentResult && !isLoading && <ResultDisplay image={currentResult} onEdit={() => setIsEditDialogOpen(true)} />}
          </div>
        </main>
        
        <HistoryGallery images={history} onSelect={handleSelectFromHistory} />
      </div>

      <EditDialog
        isOpen={isEditDialogOpen}
        onClose={() => setIsEditDialogOpen(false)}
        onSubmit={handleEditSubmit}
        isEditing={isEditing}
      />
    </div>
  );
};

export default App;
