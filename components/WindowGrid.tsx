/**
 * WindowGrid Component
 * 
 * Renders a 4x10 grid of rectangular windows representing the building facade.
 * Each window can be individually lit with RGB colors.
 */

import React from 'react';
import { RGB, isValidLightArray, rgbToString } from '@/types/led';

interface WindowGridProps {
  /** Array of 40 RGB values for the windows */
  lights: RGB[];
  /** Optional CSS class name */
  className?: string;
  /** Optional window index to highlight with glow effect */
  highlightWindow?: number;
  /** Color of the glow effect (default: blue) */
  glowColor?: string;
  /** Whether to use full screen layout (default: true) */
  fullScreen?: boolean;
}

const WindowGrid: React.FC<WindowGridProps> = ({ 
  lights, 
  className = '',
  highlightWindow,
  glowColor = 'rgba(59, 130, 246, 0.8)', // Blue glow by default
  fullScreen = true,
}) => {
  // Validate the lights array
  if (!isValidLightArray(lights)) {
    console.error('Invalid lights array. Expected 40 RGB tuples with values 0-255.');
    return (
      <div className={fullScreen ? "flex items-center justify-center min-h-screen bg-gray-300 p-8" : "p-4"}>
        <div className="text-red-600 text-xl font-bold">
          Error: Invalid lights array. Expected 40 RGB tuples with values 0-255.
        </div>
      </div>
    );
  }

  const gridContent = (
    <div className="relative">
      {/* Building container */}
      <div 
        className="grid gap-4 p-8 bg-gray-400 rounded-lg shadow-2xl"
        style={{
          gridTemplateColumns: 'repeat(10, 1fr)',
          gridTemplateRows: 'repeat(4, 1fr)',
        }}
      >
        {lights.map((rgb, index) => {
          const backgroundColor = rgbToString(rgb);
          const [r, g, b] = rgb;
          const isHighlighted = highlightWindow === index;
          
          return (
            <div
              key={index}
              className="border-2 border-gray-500 rounded-sm transition-all duration-200"
              style={{
                width: '28px',
                height: '56px',
                backgroundColor,
                boxShadow: isHighlighted 
                  ? `0 0 20px 8px ${glowColor}, 0 0 30px 12px ${glowColor}`
                  : 'none',
                transform: isHighlighted ? 'scale(1.05)' : 'scale(1)',
                zIndex: isHighlighted ? 10 : 1,
              }}
              title={`Window ${index}: RGB(${r}, ${g}, ${b})`}
            />
          );
        })}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className={`flex items-center justify-center min-h-screen bg-gray-300 p-8 ${className}`}>
        {gridContent}
      </div>
    );
  }

  return gridContent;
};

export default WindowGrid;

