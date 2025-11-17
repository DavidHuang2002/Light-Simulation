/**
 * VideoToAnimation Component
 * 
 * Allows users to upload a video/MP4 and convert it to a LED animation.
 * Shows the original video alongside the LED animation for comparison.
 */

'use client';

import React, { useState } from 'react';
import { Animation } from '@/types/led';
import { videoToAnimation } from '@/utils/imageProcessing';
import AnimationPlayer from './AnimationPlayer';

interface VideoToAnimationProps {
  onAnimationCreated?: (animation: Animation) => void;
}

const VideoToAnimation: React.FC<VideoToAnimationProps> = ({ onAnimationCreated }) => {
  const [originalVideo, setOriginalVideo] = useState<string | null>(null);
  const [ledAnimation, setLedAnimation] = useState<Animation | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string>('');
  
  // Settings
  const [frameRate, setFrameRate] = useState(10);
  const [maxFrames, setMaxFrames] = useState(100);
  const [frameDuration, setFrameDuration] = useState(100);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('video/')) {
      setError('Please upload a video file');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProgress('Loading video...');

    try {
      const { frames, frameDuration: duration, videoUrl } = await videoToAnimation(file, {
        frameRate,
        maxFrames,
        frameDuration,
      });
      
      setProgress(`Extracted ${frames.length} frames`);
      
      const animation: Animation = {
        name: `Video: ${file.name}`,
        frames,
        frameDuration: duration,
        loop: true,
      };
      
      setOriginalVideo(videoUrl);
      setLedAnimation(animation);
      
      if (onAnimationCreated) {
        onAnimationCreated(animation);
      }
      
      setProgress('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process video');
      setProgress('');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-300 p-8 overflow-y-auto">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-6xl w-full mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Video to Animation Converter</h2>
        
        {/* Settings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Frame Rate (fps): {frameRate}
            </label>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={frameRate}
              onChange={(e) => setFrameRate(parseInt(e.target.value))}
              className="w-full"
              disabled={isProcessing}
            />
            <p className="text-xs text-gray-500 mt-1">Frames extracted per second</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Frames: {maxFrames}
            </label>
            <input
              type="range"
              min="10"
              max="300"
              step="10"
              value={maxFrames}
              onChange={(e) => setMaxFrames(parseInt(e.target.value))}
              className="w-full"
              disabled={isProcessing}
            />
            <p className="text-xs text-gray-500 mt-1">Maximum total frames</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Frame Duration (ms): {frameDuration}
            </label>
            <input
              type="range"
              min="50"
              max="500"
              step="50"
              value={frameDuration}
              onChange={(e) => setFrameDuration(parseInt(e.target.value))}
              className="w-full"
              disabled={isProcessing}
            />
            <p className="text-xs text-gray-500 mt-1">Playback speed</p>
          </div>
        </div>
        
        {/* File upload */}
        <div className="mb-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Upload Video (MP4, WebM, etc.)
          </label>
          <input
            type="file"
            accept="video/*"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
            disabled={isProcessing}
          />
          {isProcessing && (
            <p className="mt-2 text-sm text-blue-600">{progress || 'Processing video...'}</p>
          )}
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
        </div>

        {/* Comparison view */}
        {originalVideo && ledAnimation && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Original video */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-700">Original Video</h3>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-black">
                <video
                  src={originalVideo}
                  controls
                  loop
                  className="w-full"
                  style={{ maxHeight: '400px' }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Total frames: {ledAnimation.frames.length}
              </p>
            </div>

            {/* LED animation preview */}
            <div>
              <h3 className="text-lg font-semibold mb-2 text-gray-700">LED Animation Preview</h3>
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden bg-gray-400 flex items-center justify-center p-4">
                <AnimationPlayer animation={ledAnimation} />
              </div>
            </div>
          </div>
        )}

        {!originalVideo && !isProcessing && (
          <div className="text-center py-12 text-gray-500">
            <p className="mb-2">Upload a video to convert it to LED animation</p>
            <p className="text-sm">Supported formats: MP4, WebM, MOV, etc.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoToAnimation;

