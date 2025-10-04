import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon, EditIcon } from './icons';

interface ResultDisplayProps {
  image: GeneratedImage;
  onEdit: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, onEdit }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `generated-image-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-gray-900 border border-green-900 rounded-lg p-4 flex flex-col items-center animate-fade-in">
      <h3 className="text-xl font-bold text-green-300 mb-4 font-mono">Generated Image</h3>
      <div className="relative group w-full max-w-lg">
        <img src={image.src} alt="Generated result" className="rounded-md w-full" />
      </div>
      <div className="flex space-x-4 mt-6">
        <button
          onClick={handleDownload}
          className="flex items-center justify-center px-5 py-2.5 bg-gray-800 text-green-400 border border-green-700 rounded-lg hover:bg-green-900 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-green-500"
        >
          <DownloadIcon className="h-5 w-5 mr-2" />
          Download
        </button>
        <button
          onClick={onEdit}
          className="flex items-center justify-center px-5 py-2.5 bg-green-500 text-black rounded-lg hover:bg-green-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-green-500 font-semibold"
        >
          <EditIcon className="h-5 w-5 mr-2" />
          Make Edits
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
