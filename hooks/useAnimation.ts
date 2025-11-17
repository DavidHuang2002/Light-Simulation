/**
 * Custom hook for managing animation playback
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Animation, AnimationState } from '@/types/led';
import { allOff } from '@/utils/testPatterns';

interface UseAnimationReturn extends AnimationState {
  play: () => void;
  pause: () => void;
  stop: () => void;
  setSpeed: (speed: number) => void;
  setFrame: (frameIndex: number) => void;
}

/**
 * Hook to manage animation playback with play/pause/stop controls
 */
export function useAnimation(animation: Animation | null): UseAnimationReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [speed, setSpeedState] = useState(1.0);
  
  const frameTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  // Get current frame lights
  const currentLights = animation?.frames[currentFrame] || allOff();

  // Clear any existing timer
  const clearTimer = useCallback(() => {
    if (frameTimerRef.current) {
      clearInterval(frameTimerRef.current);
      frameTimerRef.current = null;
    }
  }, []);

  // Play animation
  const play = useCallback(() => {
    if (!animation || animation.frames.length === 0) return;
    setIsPlaying(true);
  }, [animation]);

  // Pause animation
  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Stop animation and reset to first frame
  const stop = useCallback(() => {
    setIsPlaying(false);
    setCurrentFrame(0);
  }, []);

  // Set playback speed
  const setSpeed = useCallback((newSpeed: number) => {
    setSpeedState(Math.max(0.1, Math.min(5.0, newSpeed)));
  }, []);

  // Manually set frame
  const setFrame = useCallback((frameIndex: number) => {
    if (!animation) return;
    setCurrentFrame(Math.max(0, Math.min(animation.frames.length - 1, frameIndex)));
  }, [animation]);

  // Animation playback effect
  useEffect(() => {
    if (!animation || !isPlaying || animation.frames.length === 0) {
      clearTimer();
      return;
    }

    const effectiveFrameDuration = animation.frameDuration / speed;
    
    frameTimerRef.current = setInterval(() => {
      setCurrentFrame((prevFrame) => {
        const nextFrame = prevFrame + 1;
        
        // Check if we've reached the end
        if (nextFrame >= animation.frames.length) {
          if (animation.loop === false) {
            setIsPlaying(false);
            return prevFrame; // Stay on last frame
          }
          return 0; // Loop back to start
        }
        
        return nextFrame;
      });
    }, effectiveFrameDuration);

    return () => clearTimer();
  }, [animation, isPlaying, speed, clearTimer]);

  // Reset when animation changes
  useEffect(() => {
    setCurrentFrame(0);
    setIsPlaying(false);
  }, [animation]);

  return {
    isPlaying,
    currentFrame,
    currentLights,
    speed,
    play,
    pause,
    stop,
    setSpeed,
    setFrame,
  };
}


