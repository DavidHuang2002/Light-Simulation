'use client';

import { useState } from 'react';
import WindowGrid from '@/components/WindowGrid';
import AnimationPlayer from '@/components/AnimationPlayer';
import ImageToLED from '@/components/ImageToLED';
import VideoToAnimation from '@/components/VideoToAnimation';
import PerformanceMonitor from '@/components/PerformanceMonitor';
import { testPattern, rainbow, checkerboard, horizontalGradient, allOff } from '@/utils/testPatterns';
import { 
  waveAnimation, 
  blinkAnimation, 
  rainbowCycleAnimation, 
  scanAnimation, 
  chaseAnimation, 
  sparkleAnimation,
  digitalWaterfallAnimation,
  heartbeatAnimation,
  matrixRainAnimation,
  fireAnimation,
  lightningStormAnimation,
  knightRiderAnimation,
  tetrisAnimation,
  fireworksAnimation,
  auroraAnimation,
  equalizerAnimation,
  breathingColorsAnimation,
  ultimateLightShow,
} from '@/utils/animations';
import { Animation, LightArray } from '@/types/led';

type DisplayMode = 'static' | 'animation' | 'image' | 'video';

export default function Home() {
  const [mode, setMode] = useState<DisplayMode>('static');
  const [currentPattern, setCurrentPattern] = useState(testPattern());
  const [currentAnimation, setCurrentAnimation] = useState<Animation | null>(null);
  const [imagePattern, setImagePattern] = useState<LightArray | null>(null);
  const [videoAnimation, setVideoAnimation] = useState<Animation | null>(null);
  const [showPerformance, setShowPerformance] = useState(false);
  const [highlightWindow, setHighlightWindow] = useState<number | undefined>(2); // Highlight window 2 by default (like in photo)

  // Define available static patterns
  const patterns = {
    'Test Pattern': testPattern(),
    'Rainbow': rainbow(),
    'Checkerboard': checkerboard([255, 0, 0], [0, 0, 255]),
    'Horizontal Gradient': horizontalGradient([255, 0, 0], [0, 0, 255]),
    'All Off': allOff(),
  };

  // Define available animations
  const animations = {
    // Classic animations
    'Wave': waveAnimation(),
    'Blink': blinkAnimation(),
    'Rainbow Cycle': rainbowCycleAnimation(),
    'Scan': scanAnimation(),
    'Chase': chaseAnimation(),
    'Sparkle': sparkleAnimation(),
    
    // New show-stopping animations
    '🎬 Ultimate Light Show': ultimateLightShow(),
    '💧 Digital Waterfall': digitalWaterfallAnimation(),
    '💓 Heartbeat': heartbeatAnimation(),
    '💚 Matrix Rain': matrixRainAnimation(),
    '🔥 Fire': fireAnimation(),
    '⚡ Lightning Storm': lightningStormAnimation(),
    '🚗 Knight Rider': knightRiderAnimation(),
    '🎮 Tetris': tetrisAnimation(),
    '🎆 Fireworks': fireworksAnimation(),
    '🌌 Aurora': auroraAnimation(),
    '🎵 Equalizer': equalizerAnimation(),
    '🌈 Breathing Colors': breathingColorsAnimation(),
  };

  const handleAnimationSelect = (name: string, animation: Animation) => {
    setMode('animation');
    setCurrentAnimation(animation);
  };

  const handlePatternSelect = (name: string, pattern: typeof currentPattern) => {
    setMode('static');
    setCurrentPattern(pattern);
  };

  return (
    <div className="min-h-screen">
      {/* Performance monitor */}
      <PerformanceMonitor show={showPerformance} position="top-right" />

      {/* Control panel */}
      <div className="absolute top-4 left-4 z-10 bg-white p-4 rounded-lg shadow-lg max-w-xs">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">LED Building Simulator</h1>
        
        {/* Mode tabs */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => setMode('static')}
            className={`px-3 py-2 rounded font-medium transition-colors text-sm ${
              mode === 'static'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Static
          </button>
          <button
            onClick={() => setMode('animation')}
            className={`px-3 py-2 rounded font-medium transition-colors text-sm ${
              mode === 'animation'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Animation
          </button>
          <button
            onClick={() => setMode('image')}
            className={`px-3 py-2 rounded font-medium transition-colors text-sm ${
              mode === 'image'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Image
          </button>
          <button
            onClick={() => setMode('video')}
            className={`px-3 py-2 rounded font-medium transition-colors text-sm ${
              mode === 'video'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Video
          </button>
        </div>

        {/* Static patterns */}
        {mode === 'static' && (
          <div>
            <h2 className="text-lg font-bold mb-2 text-gray-700">Patterns:</h2>
            <div className="flex flex-col gap-2 mb-4">
              {Object.entries(patterns).map(([name, pattern]) => (
                <button
                  key={name}
                  onClick={() => handlePatternSelect(name, pattern)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-left"
                >
                  {name}
                </button>
              ))}
            </div>
            
            {/* Glow effect toggle */}
            <div className="pt-2 border-t border-gray-200">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={highlightWindow !== undefined}
                  onChange={(e) => setHighlightWindow(e.target.checked ? 2 : undefined)}
                  className="rounded"
                />
                <span>Show Glow Effect</span>
              </label>
            </div>
          </div>
        )}

        {/* Animations */}
        {mode === 'animation' && (
          <div>
            <h2 className="text-lg font-bold mb-2 text-gray-700">Animations:</h2>
            <div className="flex flex-col gap-2 max-h-[500px] overflow-y-auto pr-2">
              {Object.entries(animations).map(([name, animation]) => (
                <button
                  key={name}
                  onClick={() => handleAnimationSelect(name, animation)}
                  className={`px-4 py-2 rounded transition-colors text-left text-sm ${
                    currentAnimation?.name === animation.name
                      ? 'bg-green-500 text-white'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showPerformance}
              onChange={(e) => setShowPerformance(e.target.checked)}
              className="rounded"
            />
            <span>Show Performance Monitor</span>
          </label>
        </div>
      </div>

      {/* Display */}
      {mode === 'static' && (
        <WindowGrid 
          lights={currentPattern} 
          highlightWindow={highlightWindow}
        />
      )}
      
      {mode === 'animation' && (
        <AnimationPlayer animation={currentAnimation} />
      )}
      
      {mode === 'image' && (
        <ImageToLED onPatternCreated={setImagePattern} />
      )}
      
      {mode === 'video' && (
        <VideoToAnimation onAnimationCreated={setVideoAnimation} />
      )}
    </div>
  );
}
