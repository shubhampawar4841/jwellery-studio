'use client';

import Image from 'next/image';

interface ResultDisplayProps {
  imageUrl?: string;
  isLoading: boolean;
  error?: string;
}

export default function ResultDisplay({ imageUrl, isLoading, error }: ResultDisplayProps) {
  if (isLoading) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-8 bg-gray-50 rounded-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-gray-600">Generating your jewelry try-on...</p>
        <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-8 bg-red-50 rounded-lg border border-red-200">
        <p className="text-red-600 font-semibold">Error</p>
        <p className="text-red-500 mt-2">{error}</p>
      </div>
    );
  }

  if (!imageUrl) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-lg">
        <img
          src={imageUrl}
          alt="Jewelry try-on result"
          className="w-full h-auto"
        />
      </div>
      <div className="mt-4 flex justify-center gap-4">
        <a
          href={imageUrl}
          download="jewelry-try-on.png"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Download Image
        </a>
      </div>
    </div>
  );
}

