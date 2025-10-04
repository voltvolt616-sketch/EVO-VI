import React, { useState, useCallback, useRef } from 'react';
import type { UploadedFile } from '../types';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  label: string;
  onFileChange: (file: UploadedFile | null) => void;
  id: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, onFileChange, id }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreview(base64String);
        setFileName(file.name);
        onFileChange({ file, base64: base64String });
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      setFileName(null);
      onFileChange(null);
    }
  }, [onFileChange]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-lg font-medium text-green-300 mb-2 font-mono">{label}</label>
      <div
        onClick={handleClick}
        className="relative flex justify-center items-center w-full h-48 bg-gray-900 border-2 border-dashed border-green-500 rounded-lg cursor-pointer hover:bg-gray-800 hover:border-green-400 transition-all duration-300 group"
      >
        <input
          id={id}
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="sr-only"
        />
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="h-full w-full object-contain rounded-lg p-1" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm break-all p-2 text-center">{fileName}</p>
            </div>
          </>
        ) : (
          <div className="text-center text-gray-400 group-hover:text-green-300">
            <UploadIcon className="mx-auto h-12 w-12" />
            <p className="mt-2 text-sm">Click to upload</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;
