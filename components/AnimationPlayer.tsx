/**
 * AnimationPlayer Component
 * 
 * Provides controls for playing, pausing, and adjusting animation playback.
 * Displays the current frame and playback state.
 */

'use client';

import React from 'react';
import { Animation } from '@/types/led';
import { useAnimation } from '@/hooks/useAnimation';
import WindowGrid from './WindowGrid';

interface AnimationPlayerProps {
  /** The animation to play */
  animation: Animation | null;
  /** Optional CSS class name */
  className?: string;
}

const AnimationPlayer: React.FC<AnimationPlayerProps> = ({ animation, className = '' }) => {
  const {
    isPlaying,
    currentFrame,
    currentLights,
    speed,
    play,
    pause,
    stop,
    setSpeed,
  } = useAnimation(animation);

  if (!animation) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-300">
        <div className="text-xl text-gray-600">No animation selected</div>
      </div>
    );
  }

  const totalFrames = animation.frames.length;
  const fps = Math.round((1000 / animation.frameDuration) * speed * 10) / 10;

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen bg-gray-300 p-8 gap-8 ${className}`}>
      {/* Window grid display */}
      <div className="flex-shrink-0">
        <WindowGrid lights={currentLights} fullScreen={false} />
      </div>

      {/* Control panel - positioned below the grid */}
      <div className="bg-white/95 p-6 rounded-lg shadow-2xl min-w-[400px] max-w-[500px] flex-shrink-0">
        {/* Animation info */}
        <div className="text-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{animation.name}</h2>
          <p className="text-sm text-gray-600">
            Frame {currentFrame + 1} / {totalFrames}
          </p>
        </div>

        {/* Playback controls */}
        <div className="flex justify-center gap-3 mb-4">
          <button
            onClick={stop}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors font-medium"
            title="Stop"
          >
            ⏹ Stop
          </button>
          
          {isPlaying ? (
            <button
              onClick={pause}
              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors font-medium"
              title="Pause"
            >
              ⏸ Pause
            </button>
          ) : (
            <button
              onClick={play}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors font-medium"
              title="Play"
            >
              ▶ Play
            </button>
          )}
        </div>

        {/* Speed control */}
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Speed: {speed.toFixed(1)}x ({fps} fps)
          </label>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0.1x</span>
            <span>1.0x</span>
            <span>5.0x</span>
          </div>
        </div>

        {/* Status indicator */}
        <div className="flex items-center justify-center gap-2 mt-4 text-sm">
          <div
            className={`w-3 h-3 rounded-full ${
              isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
            }`}
          />
          <span className="text-gray-600">
            {isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AnimationPlayer;


