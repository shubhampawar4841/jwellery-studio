'use client';

import { useState, useRef } from 'react';
import { PhotoType } from '@/types/jewelry';

interface PhotoUploadProps {
  photoType: PhotoType;
  onUpload: (file: File) => void;
  uploadedImageUrl?: string;
  isLoading?: boolean;
}

export default function PhotoUpload({ photoType, onUpload, uploadedImageUrl, isLoading }: PhotoUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    // Only handle the first file, ignore others
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (e.dataTransfer.files.length > 1) {
        alert('Please upload only one photo at a time');
      }
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
      // Clear the input so the same file can be selected again if needed
      e.target.value = '';
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      onUpload(file);
    } else {
      alert('Please upload an image file');
    }
  };

  const instructions = photoType === 'face' 
    ? 'Upload a clear photo of your face (for necklaces, earrings, or mangalsutras)'
    : 'Upload a clear photo of your hand (for rings or bangles)';

  return (
    <div className="w-full">
      <p className="text-sm text-gray-600 mb-3">{instructions}</p>
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400 bg-gray-50'
        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple={false}
          onChange={handleChange}
          className="hidden"
          disabled={isLoading}
        />
        
        {uploadedImageUrl ? (
          <div className="relative w-full max-w-md mx-auto">
            <img
              src={uploadedImageUrl}
              alt="Uploaded"
              className="w-full h-auto rounded-lg"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Change Photo
            </button>
          </div>
        ) : (
          <div>
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-2 text-sm text-gray-600">
              Click to upload or drag and drop
            </p>
            <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
          </div>
        )}
      </div>
    </div>
  );
}

