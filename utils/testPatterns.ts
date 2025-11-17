/**
 * Test pattern utilities for LED building simulator
 * Provides various pre-defined patterns for testing and demonstration
 */

import { RGB, LightArray } from '@/types/led';

/**
 * Creates an array of all windows set to the same color
 */
export function solidColor(r: number, g: number, b: number): LightArray {
  return Array(40).fill([r, g, b]) as LightArray;
}

/**
 * Creates an array of all windows off (black)
 */
export function allOff(): LightArray {
  return solidColor(0, 0, 0);
}

/**
 * Creates a checkerboard pattern with two colors
 */
export function checkerboard(color1: RGB, color2: RGB): LightArray {
  return Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 10);
    const col = i % 10;
    return (row + col) % 2 === 0 ? color1 : color2;
  });
}

/**
 * Creates a rainbow pattern across all windows
 */
export function rainbow(): LightArray {
  return Array.from({ length: 40 }, (_, i) => {
    const hue = (i / 40) * 360;
    return hslToRgb(hue, 100, 50);
  });
}

/**
 * Creates a horizontal gradient from color1 to color2
 */
export function horizontalGradient(color1: RGB, color2: RGB): LightArray {
  return Array.from({ length: 40 }, (_, i) => {
    const col = i % 10;
    const t = col / 9;
    return interpolateRGB(color1, color2, t);
  });
}

/**
 * Creates a vertical gradient from color1 to color2
 */
export function verticalGradient(color1: RGB, color2: RGB): LightArray {
  return Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 10);
    const t = row / 3;
    return interpolateRGB(color1, color2, t);
  });
}

/**
 * Test pattern with mixed colors (useful for initial testing)
 */
export function testPattern(): LightArray {
  return [
    // Row 1 - Mix of colors
    [255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 255, 0], [255, 0, 255],
    [0, 255, 255], [255, 128, 0], [128, 0, 255], [0, 255, 128], [255, 128, 128],
    // Row 2 - All off (black)
    [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0],
    [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0],
    // Row 3 - All white
    [255, 255, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255],
    [255, 255, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255], [255, 255, 255],
    // Row 4 - Red to blue gradient
    [255, 0, 0], [226, 0, 28], [198, 0, 56], [170, 0, 84], [141, 0, 113],
    [113, 0, 141], [84, 0, 170], [56, 0, 198], [28, 0, 226], [0, 0, 255],
  ] as LightArray;
}

/**
 * Creates a pattern where only specified windows are lit
 */
export function selectWindows(indices: number[], color: RGB): LightArray {
  const lights = allOff();
  indices.forEach(index => {
    if (index >= 0 && index < 40) {
      lights[index] = color;
    }
  });
  return lights;
}

// Helper functions

/**
 * Converts HSL to RGB
 */
function hslToRgb(h: number, s: number, l: number): RGB {
  s /= 100;
  l /= 100;
  
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  
  let r = 0, g = 0, b = 0;
  
  if (h >= 0 && h < 60) {
    r = c; g = x; b = 0;
  } else if (h >= 60 && h < 120) {
    r = x; g = c; b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0; g = c; b = x;
  } else if (h >= 180 && h < 240) {
    r = 0; g = x; b = c;
  } else if (h >= 240 && h < 300) {
    r = x; g = 0; b = c;
  } else if (h >= 300 && h < 360) {
    r = c; g = 0; b = x;
  }
  
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255)
  ];
}

/**
 * Interpolates between two RGB colors
 */
function interpolateRGB(color1: RGB, color2: RGB, t: number): RGB {
  return [
    Math.round(color1[0] + (color2[0] - color1[0]) * t),
    Math.round(color1[1] + (color2[1] - color1[1]) * t),
    Math.round(color1[2] + (color2[2] - color1[2]) * t)
  ];
}


