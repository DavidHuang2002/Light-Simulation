/**
 * Image processing utilities for converting images to LED patterns
 */

import { LightArray, RGB } from '@/types/led';

/**
 * Converts an image file to a LED pattern by resizing and sampling colors
 */
export async function imageToLEDPattern(
  imageFile: File
): Promise<{ pattern: LightArray; imageUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        try {
          const pattern = processImageToGrid(img);
          const imageUrl = e.target?.result as string;
          resolve({ pattern, imageUrl });
        } catch (error) {
          reject(error);
        }
      };
      
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(imageFile);
  });
}

/**
 * Processes an Image element into a 4x10 LED grid pattern
 */
function processImageToGrid(img: HTMLImageElement): LightArray {
  // Create a canvas to process the image
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  
  if (!ctx) {
    throw new Error('Failed to get canvas context');
  }
  
  // Set canvas to 10x4 (matching our LED grid columns x rows)
  canvas.width = 10;
  canvas.height = 4;
  
  // Draw the image scaled to fit the canvas
  ctx.drawImage(img, 0, 0, 10, 4);
  
  // Extract pixel data
  const imageData = ctx.getImageData(0, 0, 10, 4);
  const pixels = imageData.data;
  
  const pattern: LightArray = [];
  
  // Convert pixels to RGB array
  // Canvas is row-major, so we iterate row by row
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      const pixelIndex = (row * 10 + col) * 4;
      const r = pixels[pixelIndex];
      const g = pixels[pixelIndex + 1];
      const b = pixels[pixelIndex + 2];
      // Note: pixels[pixelIndex + 3] is alpha, we ignore it
      
      pattern.push([r, g, b]);
    }
  }
  
  return pattern;
}

/**
 * Extracts frames from a video file and converts to animation
 */
export async function videoToAnimation(
  videoFile: File,
  options: {
    frameRate?: number;      // Frames per second to extract (default: 10)
    maxFrames?: number;      // Maximum number of frames (default: 100)
    frameDuration?: number;  // Duration per frame in ms (default: 100)
  } = {}
): Promise<{
  frames: LightArray[];
  frameDuration: number;
  videoUrl: string;
}> {
  const {
    frameRate = 10,
    maxFrames = 100,
    frameDuration = 100,
  } = options;
  
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const videoUrl = URL.createObjectURL(videoFile);
    
    video.onloadedmetadata = async () => {
      try {
        const duration = video.duration;
        const interval = 1 / frameRate;
        const totalFramesToExtract = Math.min(
          Math.floor(duration * frameRate),
          maxFrames
        );
        
        const frames: LightArray[] = [];
        
        // Extract frames at regular intervals
        for (let i = 0; i < totalFramesToExtract; i++) {
          const time = i * interval;
          const frame = await extractFrameAtTime(video, time);
          frames.push(frame);
        }
        
        resolve({ frames, frameDuration, videoUrl });
      } catch (error) {
        reject(error);
      }
    };
    
    video.onerror = () => reject(new Error('Failed to load video'));
    video.src = videoUrl;
  });
}

/**
 * Extracts a single frame from video at specified time
 */
function extractFrameAtTime(
  video: HTMLVideoElement,
  time: number
): Promise<LightArray> {
  return new Promise((resolve, reject) => {
    video.currentTime = time;
    
    video.onseeked = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        
        // Set canvas to 10x4
        canvas.width = 10;
        canvas.height = 4;
        
        // Draw current video frame
        ctx.drawImage(video, 0, 0, 10, 4);
        
        // Extract pixel data
        const imageData = ctx.getImageData(0, 0, 10, 4);
        const pixels = imageData.data;
        
        const frame: LightArray = [];
        
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 10; col++) {
            const pixelIndex = (row * 10 + col) * 4;
            const r = pixels[pixelIndex];
            const g = pixels[pixelIndex + 1];
            const b = pixels[pixelIndex + 2];
            
            frame.push([r, g, b]);
          }
        }
        
        resolve(frame);
      } catch (error) {
        reject(error);
      }
    };
  });
}

/**
 * Applies dithering to make the low-resolution conversion look better
 */
export function applyDithering(pattern: LightArray): LightArray {
  // Simple Floyd-Steinberg dithering could be applied here
  // For now, we just return the pattern as-is
  // This is a placeholder for future enhancement
  return pattern;
}

/**
 * Adjusts brightness of an entire pattern
 */
export function adjustPatternBrightness(
  pattern: LightArray,
  factor: number
): LightArray {
  return pattern.map(([r, g, b]) => [
    Math.min(255, Math.max(0, Math.round(r * factor))),
    Math.min(255, Math.max(0, Math.round(g * factor))),
    Math.min(255, Math.max(0, Math.round(b * factor))),
  ]);
}

/**
 * Applies contrast adjustment to pattern
 */
export function adjustPatternContrast(
  pattern: LightArray,
  factor: number
): LightArray {
  const contrastFactor = (259 * (factor + 255)) / (255 * (259 - factor));
  
  return pattern.map(([r, g, b]) => [
    Math.min(255, Math.max(0, Math.round(contrastFactor * (r - 128) + 128))),
    Math.min(255, Math.max(0, Math.round(contrastFactor * (g - 128) + 128))),
    Math.min(255, Math.max(0, Math.round(contrastFactor * (b - 128) + 128))),
  ]);
}

