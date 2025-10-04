import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon } from './icons';

interface HistoryGalleryProps {
  images: GeneratedImage[];
  onSelect: (image: GeneratedImage) => void;
}

const HistoryGallery: React.FC<HistoryGalleryProps> = ({ images, onSelect }) => {
  const handleDownload = (e: React.MouseEvent, src: string, id: string) => {
    e.stopPropagation(); // Prevent onSelect from firing
    const link = document.createElement('a');
    link.href = src;
    link.download = `generated-image-${id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="w-full mt-16">
      <h2 className="text-2xl font-bold text-green-300 mb-6 text-center font-mono">Image History</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {images.map((image) => (
          <div
            key={image.id}
            onClick={() => onSelect(image)}
            className="relative group aspect-square bg-gray-900 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-green-500 transition-all duration-300"
          >
            <img src={image.src} alt={`Generated ${image.id}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
              <button
                onClick={(e) => handleDownload(e, image.src, image.id)}
                className="opacity-0 group-hover:opacity-100 p-3 bg-green-500 text-black rounded-full hover:bg-green-400 transition-all duration-300 transform group-hover:scale-100 scale-90"
                aria-label="Download image"
              >
                <DownloadIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryGallery;
