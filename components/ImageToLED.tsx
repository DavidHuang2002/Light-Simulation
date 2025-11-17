/**
 * ImageToLED Component
 * 
 * Allows users to upload an image and convert it to a LED pattern.
 * Shows the original image alongside the LED representation for comparison.
 */

'use client';

import React, { useState } from 'react';
import { LightArray } from '@/types/led';
import { imageToLEDPattern, adjustPatternBrightness, adjustPatternContrast } from '@/utils/imageProcessing';
import WindowGrid from './WindowGrid';

interface ImageToLEDProps {
  onPatternCreated?: (pattern: LightArray) => void;
}

const ImageToLED: React.FC<ImageToLEDProps> = ({ onPatternCreated }) => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [ledPattern, setLedPattern] = useState<LightArray | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(1.0);
  const [contrast, setContrast] = useState(0);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const { pattern, imageUrl } = await imageToLEDPattern(file);
      setOriginalImage(imageUrl);
      setLedPattern(pattern);
      
      if (onPatternCreated) {
        onPatternCreated(pattern);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBrightnessChange = (value: number) => {
    setBrightness(value);
    if (ledPattern) {
      const adjusted = adjustPatternBrightness(ledPattern, value);
      if (onPatternCreated) {
        onPatternCreated(adjusted);
      }
    }
  };

  const handleContrastChange = (value: number) => {
    setContrast(value);
    if (ledPattern) {
      let adjusted = adjustPatternBrightness(ledPattern, brightness);
      adjusted = adjustPatternContrast(adjusted, value);
      if (onPatternCreated) {
        onPatternCreated(adjusted);
      }
    }
  };

  const getAdjustedPattern = (): LightArray | null => {
    if (!ledPattern) return null;
    let adjusted = adjustPatternBrightness(ledPattern, brightness);
    adjusted = adjustPatternContrast(adjusted, contrast);
    return adjusted;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-300 p-8">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl w-full">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Image to LED Converter</h2>
        
        {/* File upload */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Upload Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
            disabled={isProcessing}
          />
          {isProcessing && (
            <p className="mt-2 text-sm text-blue-600">Processing image...</p>
          )}
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        {/* Adjustments */}
        {ledPattern && (
          <div className="mb-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brightness: {brightness.toFixed(2)}
              </label>
              <input
                type="range"
                min="0.1"
                max="2"
                step="0.1"
                value={brightness}
                onChange={(e) => handleBrightnessChange(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contrast: {contrast}
              </label>
              <input
                type="range"
                min="-100"
                max="100"
                step="10"
                value={contrast}
                onChange={(e) => handleContrastChange(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>
        )}

        {/* Comparison view */}
        {originalImage && ledPattern && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Original image */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-700">Original Image</h3>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center" style={{ minHeight: '300px' }}>
                <img
                  src={originalImage}
                  alt="Original"
                  className="max-w-full max-h-[400px] object-contain"
                />
              </div>
            </div>

            {/* LED pattern */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-700">LED Pattern</h3>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-400 flex items-center justify-center p-4">
                <div 
                  className="grid gap-2 p-4 bg-gray-400 rounded-lg"
                  style={{
                    gridTemplateColumns: 'repeat(10, 1fr)',
                    gridTemplateRows: 'repeat(4, 1fr)',
                  }}
                >
                  {getAdjustedPattern()?.map((rgb, index) => {
                    const [r, g, b] = rgb;
                    return (
                      <div
                        key={index}
                        className="border border-gray-500 rounded-sm"
                        style={{
                          width: '28px',
                          height: '56px',
                          backgroundColor: `rgb(${r}, ${g}, ${b})`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {!originalImage && !isProcessing && (
          <div className="text-center py-12 text-gray-500">
            Upload an image to see the LED conversion
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageToLED;

