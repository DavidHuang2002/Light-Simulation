/**
 * Animation helper utilities
 * 
 * Provides utility functions for creating custom animations programmatically.
 * These helpers make it easier to build complex animations without manually
 * creating each frame.
 */

import { Animation, LightArray, RGB } from '@/types/led';
import { allOff } from './testPatterns';

/**
 * Creates a simple frame sequence from an array of light arrays
 */
export function createAnimation(
  name: string,
  frames: LightArray[],
  frameDuration: number,
  loop: boolean = true
): Animation {
  return { name, frames, frameDuration, loop };
}

/**
 * Repeats a single frame multiple times
 */
export function repeatFrame(frame: LightArray, count: number): LightArray[] {
  return Array(count).fill(frame);
}

/**
 * Creates an animation that transitions between multiple patterns
 */
export function transitionAnimation(
  patterns: LightArray[],
  stepsPerTransition: number,
  frameDuration: number
): Animation {
  const frames: LightArray[] = [];

  for (let i = 0; i < patterns.length - 1; i++) {
    const start = patterns[i];
    const end = patterns[i + 1];

    for (let step = 0; step < stepsPerTransition; step++) {
      const t = step / (stepsPerTransition - 1);
      const frame = start.map((startRgb, index) => {
        const endRgb = end[index];
        return [
          Math.round(startRgb[0] + (endRgb[0] - startRgb[0]) * t),
          Math.round(startRgb[1] + (endRgb[1] - startRgb[1]) * t),
          Math.round(startRgb[2] + (endRgb[2] - startRgb[2]) * t),
        ] as RGB;
      });
      frames.push(frame);
    }
  }

  return {
    name: 'Transition',
    frames,
    frameDuration,
    loop: false,
  };
}

/**
 * Applies a function to each window to create a single frame
 */
export function mapWindows(
  fn: (row: number, col: number, index: number) => RGB
): LightArray {
  return Array.from({ length: 40 }, (_, index) => {
    const row = Math.floor(index / 10);
    const col = index % 10;
    return fn(row, col, index);
  });
}

/**
 * Creates an animation by applying a function to each frame
 */
export function generateFrames(
  numFrames: number,
  fn: (frameIndex: number, row: number, col: number, windowIndex: number) => RGB
): LightArray[] {
  return Array.from({ length: numFrames }, (_, frameIndex) => {
    return mapWindows((row, col, windowIndex) => 
      fn(frameIndex, row, col, windowIndex)
    );
  });
}

/**
 * Reverses an animation (plays backwards)
 */
export function reverseAnimation(animation: Animation): Animation {
  return {
    ...animation,
    name: `${animation.name} (Reversed)`,
    frames: [...animation.frames].reverse(),
  };
}

/**
 * Concatenates multiple animations into one
 */
export function concatenateAnimations(
  name: string,
  animations: Animation[]
): Animation {
  const allFrames = animations.flatMap(anim => anim.frames);
  const avgDuration = animations.reduce((sum, anim) => sum + anim.frameDuration, 0) / animations.length;

  return {
    name,
    frames: allFrames,
    frameDuration: Math.round(avgDuration),
    loop: animations.every(anim => anim.loop !== false),
  };
}

/**
 * Creates a ping-pong animation (plays forward then backward)
 */
export function pingPongAnimation(animation: Animation): Animation {
  const forwardFrames = animation.frames;
  const backwardFrames = [...forwardFrames].reverse().slice(1, -1);

  return {
    ...animation,
    name: `${animation.name} (Ping-Pong)`,
    frames: [...forwardFrames, ...backwardFrames],
  };
}

/**
 * Sets specific windows to a color in a frame
 */
export function setWindows(
  baseFrame: LightArray,
  windowIndices: number[],
  color: RGB
): LightArray {
  const newFrame = [...baseFrame];
  windowIndices.forEach(index => {
    if (index >= 0 && index < 40) {
      newFrame[index] = color;
    }
  });
  return newFrame;
}

/**
 * Gets windows in a specific row (0-3)
 */
export function getRowIndices(row: number): number[] {
  if (row < 0 || row > 3) return [];
  return Array.from({ length: 10 }, (_, i) => row * 10 + i);
}

/**
 * Gets windows in a specific column (0-9)
 */
export function getColumnIndices(col: number): number[] {
  if (col < 0 || col > 9) return [];
  return Array.from({ length: 4 }, (_, i) => i * 10 + col);
}

/**
 * Gets windows in a rectangular region
 */
export function getRectangleIndices(
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number
): number[] {
  const indices: number[] = [];
  for (let row = startRow; row <= endRow; row++) {
    for (let col = startCol; col <= endCol; col++) {
      if (row >= 0 && row < 4 && col >= 0 && col < 10) {
        indices.push(row * 10 + col);
      }
    }
  }
  return indices;
}

/**
 * Creates a text scrolling animation (simple 5x5 characters)
 * Note: This is a basic implementation - you can expand it for full text
 */
export function scrollTextAnimation(
  text: string,
  color: RGB,
  frameDuration: number
): Animation {
  // This is a simplified version - you would need a font map for full implementation
  const frames: LightArray[] = [];
  const numFrames = 20; // Scroll across screen

  for (let frame = 0; frame < numFrames; frame++) {
    frames.push(allOff()); // For now, just placeholder
  }

  return {
    name: `Scroll: ${text}`,
    frames,
    frameDuration,
    loop: true,
  };
}

/**
 * Interpolates between two RGB colors
 */
export function interpolateColor(color1: RGB, color2: RGB, t: number): RGB {
  return [
    Math.round(color1[0] + (color2[0] - color1[0]) * t),
    Math.round(color1[1] + (color2[1] - color1[1]) * t),
    Math.round(color1[2] + (color2[2] - color1[2]) * t),
  ];
}

/**
 * Applies brightness multiplier to an RGB color
 */
export function adjustBrightness(color: RGB, factor: number): RGB {
  return [
    Math.min(255, Math.max(0, Math.round(color[0] * factor))),
    Math.min(255, Math.max(0, Math.round(color[1] * factor))),
    Math.min(255, Math.max(0, Math.round(color[2] * factor))),
  ];
}


