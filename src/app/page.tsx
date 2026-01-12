'use client';

import { useState, useEffect } from 'react';
import { JewelryCategory, JewelryItem, CATEGORY_CONFIGS } from '@/types/jewelry';
import { parseJewelryCSV } from '@/utils/csvParser';
import JewelryGrid from '@/components/JewelryGrid';
import PhotoUpload from '@/components/PhotoUpload';
import ResultDisplay from '@/components/ResultDisplay';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<JewelryCategory>('necklace');
  const [jewelryItems, setJewelryItems] = useState<JewelryItem[]>([]);
  const [selectedJewelry, setSelectedJewelry] = useState<JewelryItem | null>(null);
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string>('');
  const [resultImageUrl, setResultImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [loadingItems, setLoadingItems] = useState(false);

  // Load jewelry items when category changes
  useEffect(() => {
    const loadItems = async () => {
      setLoadingItems(true);
      setError(''); // Clear previous errors
      setJewelryItems([]); // Clear previous items
      try {
        const items = await parseJewelryCSV(selectedCategory);
        if (items.length === 0) {
          setError(`No items found for ${CATEGORY_CONFIGS[selectedCategory].name}. Please check the CSV file.`);
        } else {
          setJewelryItems(items);
        }
        setSelectedJewelry(null); // Reset selection when category changes
      } catch (err: any) {
        console.error('Error loading jewelry items:', err);
        setError(err.message || `Failed to load ${CATEGORY_CONFIGS[selectedCategory].name} items. Please check the console for details.`);
        setJewelryItems([]);
      } finally {
        setLoadingItems(false);
      }
    };

    loadItems();
  }, [selectedCategory]);

  const handlePhotoUpload = (file: File) => {
    setUploadedPhoto(file);
    const url = URL.createObjectURL(file);
    setUploadedPhotoUrl(url);
    setResultImageUrl(''); // Clear previous result
    setError('');
  };

  const uploadImageToServer = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to upload image');
    }

    const data = await response.json();
    return data.url;
  };

  const handleGenerate = async () => {
    if (!selectedJewelry || !uploadedPhoto) {
      setError('Please select a jewelry item and upload your photo');
      return;
    }

    setIsLoading(true);
    setError('');
    setResultImageUrl('');

    try {
      // Convert uploaded photo to base64 data URL
      const photoDataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(uploadedPhoto);
      });

      // Note: fal.ai may require public URLs. If data URLs don't work,
      // you'll need to upload images to a cloud storage service first
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: photoDataUrl,
          jewelryImageUrl: selectedJewelry.imageUrl,
          prompt: `Add the ${selectedJewelry.name} jewelry from the reference image to the person in the photo naturally and realistically. Make sure the jewelry fits perfectly and looks authentic. The jewelry should be positioned correctly: ${CATEGORY_CONFIGS[selectedCategory].photoType === 'face' ? 'on the face/neck area' : 'on the hand/wrist area'}.`,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image');
      }

      if (data.imageUrl) {
        setResultImageUrl(data.imageUrl);
      } else {
        throw new Error('No image URL returned from API');
      }
    } catch (err: any) {
      console.error('Error generating image:', err);
      setError(err.message || 'Failed to generate image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const currentConfig = CATEGORY_CONFIGS[selectedCategory];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Jewelry Try-On Studio
          </h1>
          <p className="text-gray-600">
            Select jewelry, upload your photo, and see how it looks on you!
          </p>
        </header>

        {/* Category Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Select Category</h2>
          <div className="flex flex-wrap gap-3">
            {(Object.keys(CATEGORY_CONFIGS) as JewelryCategory[]).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {CATEGORY_CONFIGS[category].name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Jewelry Selection */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Select {currentConfig.name}
            </h2>
            {loadingItems ? (
              <div className="flex flex-col justify-center items-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-gray-600">Loading {currentConfig.name}...</p>
              </div>
            ) : error && jewelryItems.length === 0 ? (
              <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 font-semibold">Error Loading Items</p>
                <p className="text-red-500 text-sm mt-2">{error}</p>
                <p className="text-gray-600 text-xs mt-4">Check the browser console for more details.</p>
              </div>
            ) : jewelryItems.length === 0 ? (
              <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800">No items found</p>
                <p className="text-yellow-700 text-sm mt-2">The CSV file may be empty or incorrectly formatted.</p>
              </div>
            ) : (
              <JewelryGrid
                items={jewelryItems}
                onSelect={setSelectedJewelry}
                selectedId={selectedJewelry?.id}
              />
            )}
            {selectedJewelry && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="font-semibold text-gray-800">Selected: {selectedJewelry.name}</p>
                {selectedJewelry.newPrice && (
                  <p className="text-blue-600 font-semibold">{selectedJewelry.newPrice}</p>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Photo Upload & Result */}
          <div className="space-y-6">
            {/* Photo Upload */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Upload Your Photo</h2>
              <PhotoUpload
                photoType={currentConfig.photoType}
                onUpload={handlePhotoUpload}
                uploadedImageUrl={uploadedPhotoUrl}
                isLoading={isLoading}
              />
            </div>

            {/* Generate Button */}
            {selectedJewelry && uploadedPhoto && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <button
                  onClick={handleGenerate}
                  disabled={isLoading}
                  className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
                >
                  {isLoading ? 'Generating...' : 'Generate Try-On'}
                </button>
              </div>
            )}

            {/* Result Display */}
            {(isLoading || resultImageUrl || error) && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Result</h2>
                <ResultDisplay
                  imageUrl={resultImageUrl}
                  isLoading={isLoading}
                  error={error}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
