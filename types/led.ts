/**
 * Type definitions for LED building simulator
 */

/**
 * RGB color tuple representing red, green, and blue values (0-255)
 */
export type RGB = [number, number, number];

/**
 * Array of 40 RGB values representing all windows in the 4x10 grid
 * Index mapping: 0-9 = row 1, 10-19 = row 2, 20-29 = row 3, 30-39 = row 4
 */
export type LightArray = RGB[];

/**
 * Animation definition containing frames and timing
 */
export interface Animation {
  /** Name of the animation */
  name: string;
  /** Array of frames (each frame is a LightArray) */
  frames: LightArray[];
  /** Duration of each frame in milliseconds */
  frameDuration: number;
  /** Whether to loop the animation (default: true) */
  loop?: boolean;
}

/**
 * Animation playback state
 */
export interface AnimationState {
  /** Whether the animation is currently playing */
  isPlaying: boolean;
  /** Current frame index */
  currentFrame: number;
  /** Current frame data */
  currentLights: LightArray;
  /** Playback speed multiplier (1.0 = normal speed) */
  speed: number;
}

/**
 * Validates that an RGB tuple has valid values (0-255)
 */
export function isValidRGB(rgb: RGB): boolean {
  return rgb.length === 3 && 
         rgb.every(value => Number.isInteger(value) && value >= 0 && value <= 255);
}

/**
 * Validates that a light array has exactly 40 elements with valid RGB values
 */
export function isValidLightArray(lights: RGB[]): boolean {
  return lights.length === 40 && lights.every(isValidRGB);
}

/**
 * Validates that an animation has valid frames
 */
export function isValidAnimation(animation: Animation): boolean {
  return (
    animation.frames.length > 0 &&
    animation.frames.every(isValidLightArray) &&
    animation.frameDuration > 0
  );
}

/**
 * Converts an RGB tuple to a CSS color string
 */
export function rgbToString(rgb: RGB): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

