/**
 * Pre-defined animations for LED building simulator
 */

import { Animation, LightArray, RGB } from "@/types/led";
import { allOff, solidColor } from "@/utils/testPatterns";

/**
 * Wave animation - a wave of color moves across the building
 */
export function waveAnimation(): Animation {
  const frames: LightArray[] = [];
  const waveColor: RGB = [0, 150, 255]; // Blue wave
  const numFrames = 15;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Calculate wave position
    const waveCenter = (frame / numFrames) * 10;

    for (let i = 0; i < 40; i++) {
      const col = i % 10;
      const distance = Math.abs(col - waveCenter);

      // Create wave effect with falloff
      if (distance < 2) {
        const intensity = 1 - distance / 2;
        lights[i] = [
          Math.round(waveColor[0] * intensity),
          Math.round(waveColor[1] * intensity),
          Math.round(waveColor[2] * intensity),
        ];
      }
    }

    frames.push(lights);
  }

  return {
    name: "Wave",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Blink animation - all windows blink on and off
 */
export function blinkAnimation(): Animation {
  const onColor: RGB = [255, 255, 0]; // Yellow

  return {
    name: "Blink",
    frames: [solidColor(onColor[0], onColor[1], onColor[2]), allOff()],
    frameDuration: 500,
    loop: true,
  };
}

/**
 * Rainbow cycle animation - cycles through rainbow colors
 */
export function rainbowCycleAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 60;

  for (let frame = 0; frame < numFrames; frame++) {
    const hueOffset = (frame / numFrames) * 360;
    const lights: LightArray = [];

    for (let i = 0; i < 40; i++) {
      const hue = (hueOffset + (i / 40) * 360) % 360;
      lights.push(hslToRgb(hue, 100, 50));
    }

    frames.push(lights);
  }

  return {
    name: "Rainbow Cycle",
    frames,
    frameDuration: 50,
    loop: true,
  };
}

/**
 * Scan animation - a line scans down the building
 */
export function scanAnimation(): Animation {
  const frames: LightArray[] = [];
  const scanColor: RGB = [255, 0, 0]; // Red
  const numFrames = 6; // 4 rows + 2 blank

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    if (frame < 4) {
      // Light up entire row
      for (let col = 0; col < 10; col++) {
        const index = frame * 10 + col;
        lights[index] = scanColor;
      }
    }

    frames.push(lights);
  }

  return {
    name: "Scan",
    frames,
    frameDuration: 200,
    loop: true,
  };
}

/**
 * Chase animation - lights chase each other around the building
 */
export function chaseAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 40;
  const chaseLength = 5;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    for (let i = 0; i < chaseLength; i++) {
      const index = (frame + i) % 40;
      const intensity = 1 - i / chaseLength;
      lights[index] = [
        Math.round(0 * intensity),
        Math.round(255 * intensity),
        Math.round(0 * intensity),
      ];
    }

    frames.push(lights);
  }

  return {
    name: "Chase",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Sparkle animation - random windows light up
 */
export function sparkleAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 30;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Light up 5-10 random windows
    const numSparkles = 5 + Math.floor(Math.random() * 6);
    for (let i = 0; i < numSparkles; i++) {
      const index = Math.floor(Math.random() * 40);
      lights[index] = [255, 255, 255]; // White sparkles
    }

    frames.push(lights);
  }

  return {
    name: "Sparkle",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Fade animation - smooth fade from one color to another
 */
export function fadeAnimation(color1: RGB, color2: RGB): Animation {
  const frames: LightArray[] = [];
  const numFrames = 30;

  for (let frame = 0; frame < numFrames; frame++) {
    const t = frame / (numFrames - 1);
    const r = Math.round(color1[0] + (color2[0] - color1[0]) * t);
    const g = Math.round(color1[1] + (color2[1] - color1[1]) * t);
    const b = Math.round(color1[2] + (color2[2] - color1[2]) * t);

    frames.push(solidColor(r, g, b));
  }

  return {
    name: "Fade",
    frames,
    frameDuration: 50,
    loop: false,
  };
}

/**
 * Digital Waterfall - cascading colors from top to bottom
 */
export function digitalWaterfallAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 60;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Create multiple "drops" per column at different times
    for (let col = 0; col < 10; col++) {
      // Each column drops at slightly different times
      const colOffset = col * 3;
      const dropPosition = ((frame + colOffset) % 50) / 10; // 0 to 5

      // Draw the drop and its trail
      for (let row = 0; row < 4; row++) {
        const distanceFromDrop = dropPosition - row;

        // Drop is passing through or has passed this row
        if (distanceFromDrop >= 0 && distanceFromDrop < 2) {
          const index = row * 10 + col;

          if (distanceFromDrop < 0.5) {
            // Bright head of the drop
            lights[index] = [100, 200, 255];
          } else if (distanceFromDrop < 1) {
            // Fading trail
            const fade = 1 - (distanceFromDrop - 0.5) / 0.5;
            lights[index] = [
              Math.round(30 * fade),
              Math.round(100 * fade),
              Math.round(200 * fade),
            ];
          } else {
            // Long tail
            const fade = 1 - (distanceFromDrop - 1) / 1;
            lights[index] = [
              Math.round(10 * fade),
              Math.round(50 * fade),
              Math.round(100 * fade),
            ];
          }
        }
      }
    }

    frames.push(lights);
  }

  return {
    name: "Digital Waterfall",
    frames,
    frameDuration: 60,
    loop: true,
  };
}

/**
 * Heartbeat Pulse - pulses from center outward
 */
export function heartbeatAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 40;
  const heartColor: RGB = [255, 0, 50]; // Red

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Two beats per cycle
    const beat1 = Math.sin((frame / numFrames) * Math.PI * 2) * 0.5 + 0.5;
    const beat2 = Math.sin((frame / numFrames) * Math.PI * 4) * 0.3;
    const intensity = Math.max(0, Math.min(1, beat1 + beat2));

    // Pulse from center
    const centerRow = 1.5;
    const centerCol = 4.5;

    for (let i = 0; i < 40; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;

      const distance = Math.sqrt(
        Math.pow(row - centerRow, 2) + Math.pow((col - centerCol) * 0.5, 2)
      );

      const falloff = Math.max(0, 1 - distance / 4);
      const brightness = intensity * falloff;

      lights[i] = [
        Math.round(heartColor[0] * brightness),
        Math.round(heartColor[1] * brightness),
        Math.round(heartColor[2] * brightness),
      ];
    }

    frames.push(lights);
  }

  return {
    name: "Heartbeat",
    frames,
    frameDuration: 50,
    loop: true,
  };
}

/**
 * Matrix Rain - green characters falling
 */
export function matrixRainAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 50;

  // Each column has its own falling "character"
  const columnPositions = Array.from({ length: 10 }, () => Math.random() * 8);
  const columnSpeeds = Array.from(
    { length: 10 },
    () => 0.3 + Math.random() * 0.3
  );

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    for (let col = 0; col < 10; col++) {
      const position = columnPositions[col];

      // Draw trail
      for (let row = 0; row < 4; row++) {
        const distance = position - row;

        if (distance >= -1 && distance < 3) {
          const index = row * 10 + col;
          let intensity: number;

          if (distance < 0) {
            intensity = 1 + distance; // Fade in
          } else if (distance < 1) {
            intensity = 1; // Bright head
          } else {
            intensity = Math.max(0, 1 - (distance - 1) / 2); // Fade out trail
          }

          lights[index] = [
            0,
            Math.round(255 * intensity),
            Math.round(100 * intensity),
          ];
        }
      }

      // Update position
      columnPositions[col] += columnSpeeds[col];
      if (columnPositions[col] > 7) {
        columnPositions[col] = -1;
        columnSpeeds[col] = 0.3 + Math.random() * 0.3;
      }
    }

    frames.push(lights);
  }

  return {
    name: "Matrix Rain",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Fire/Flames - realistic fire effect
 */
export function fireAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 40;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights: LightArray = [];

    for (let i = 0; i < 40; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;

      // Fire is hotter at bottom, cooler at top
      const baseIntensity = 1 - row / 4;
      const flicker = 0.7 + Math.random() * 0.3;
      const intensity = baseIntensity * flicker;

      // Column variation
      const columnVariation = Math.sin((frame + col) * 0.3) * 0.2 + 0.8;
      const finalIntensity = intensity * columnVariation;

      // Color gradient: red -> orange -> yellow -> white
      let r: number, g: number, b: number;

      if (finalIntensity > 0.7) {
        // Hot: yellow to white
        const t = (finalIntensity - 0.7) / 0.3;
        r = 255;
        g = 255;
        b = Math.round(t * 200);
      } else if (finalIntensity > 0.4) {
        // Medium: orange to yellow
        const t = (finalIntensity - 0.4) / 0.3;
        r = 255;
        g = Math.round(150 + t * 105);
        b = 0;
      } else {
        // Cool: red to orange
        const t = finalIntensity / 0.4;
        r = Math.round(150 + t * 105);
        g = Math.round(t * 150);
        b = 0;
      }

      lights.push([r, g, b]);
    }

    frames.push(lights);
  }

  return {
    name: "Fire",
    frames,
    frameDuration: 80,
    loop: true,
  };
}

/**
 * Lightning Storm - random lightning strikes
 */
export function lightningStormAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 60;
  const bgColor: RGB = [20, 20, 60]; // Dark blue

  for (let frame = 0; frame < numFrames; frame++) {
    let lights: LightArray;

    // Random lightning strikes
    if (Math.random() < 0.15) {
      // Lightning flash - entire building
      const intensity = 0.7 + Math.random() * 0.3;
      lights = solidColor(
        Math.round(255 * intensity),
        Math.round(255 * intensity),
        Math.round(255 * intensity)
      );
    } else if (Math.random() < 0.2) {
      // Column lightning
      lights = Array(40).fill(bgColor) as LightArray;
      const col = Math.floor(Math.random() * 10);
      const intensity = 0.8 + Math.random() * 0.2;

      for (let row = 0; row < 4; row++) {
        const index = row * 10 + col;
        lights[index] = [
          Math.round(200 * intensity),
          Math.round(200 * intensity),
          Math.round(255 * intensity),
        ];
      }
    } else {
      // Background
      lights = Array(40).fill(bgColor) as LightArray;
    }

    frames.push(lights);
  }

  return {
    name: "Lightning Storm",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Knight Rider Scanner - KITT effect
 */
export function knightRiderAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 36; // 18 each direction
  const scanColor: RGB = [255, 0, 0]; // Red
  const trailLength = 4;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Bounce back and forth
    let position: number;
    if (frame < 18) {
      position = frame / 2; // 0 to 9
    } else {
      position = 9 - (frame - 18) / 2; // 9 to 0
    }

    // Draw scanner with trail
    for (let col = 0; col < 10; col++) {
      const distance = Math.abs(col - position);

      if (distance < trailLength) {
        const intensity = 1 - distance / trailLength;

        for (let row = 0; row < 4; row++) {
          const index = row * 10 + col;
          lights[index] = [
            Math.round(scanColor[0] * intensity),
            Math.round(scanColor[1] * intensity),
            Math.round(scanColor[2] * intensity),
          ];
        }
      }
    }

    frames.push(lights);
  }

  return {
    name: "Knight Rider",
    frames,
    frameDuration: 60,
    loop: true,
  };
}

/**
 * Tetris Game - simple version with basic rules
 */
export function tetrisAnimation(): Animation {
  const frames: LightArray[] = [];

  // Simple colors
  const colors: RGB[] = [
    [0, 240, 240], // Cyan
    [240, 240, 0], // Yellow
    [160, 0, 240], // Purple
    [0, 240, 0], // Green
    [240, 0, 0], // Red
    [0, 100, 240], // Blue
    [240, 160, 0], // Orange
  ];

  // Grid state: 4 rows x 10 columns
  // null = empty, RGB = filled with that color
  const grid: (RGB | null)[][] = [
    [null, null, null, null, null, null, null, null, null, null], // Row 0
    [null, null, null, null, null, null, null, null, null, null], // Row 1
    [null, null, null, null, null, null, null, null, null, null], // Row 2
    [null, null, null, null, null, null, null, null, null, null], // Row 3 (bottom)
  ];

  // Simple pieces: just 3-wide horizontal bars
  const pieces = [
    { col: 1, color: colors[0] }, // Piece at column 1-2-3
    { col: 4, color: colors[1] }, // Piece at column 4-5-6
    { col: 0, color: colors[2] }, // Piece at column 0-1-2
    { col: 3, color: colors[3] }, // Piece at column 3-4-5
    { col: 6, color: colors[4] }, // Piece at column 6-7-8
    { col: 2, color: colors[5] }, // Piece at column 2-3-4
    { col: 5, color: colors[6] }, // Piece at column 5-6-7
  ];

  let pieceNum = 0;

  // Generate frames
  for (let frame = 0; frame < 200; frame++) {
    const cycleFrame = frame % 40; // 40 frames per piece

    // STEP 1: Check for completed rows (all 10 blocks filled)
    if (cycleFrame === 0 && frame > 0) {
      for (let row = 3; row >= 0; row--) {
        // Count filled blocks in this row
        let filled = 0;
        for (let col = 0; col < 10; col++) {
          if (grid[row][col] !== null) filled++;
        }

        // If ALL 10 blocks are filled, clear the row
        if (filled === 10) {
          // Remove this row
          grid.splice(row, 1);
          // Add new empty row at top
          grid.unshift([
            null,
            null,
            null,
            null,
            null,
            null,
            null,
            null,
            null,
            null,
          ]);
        }
      }
    }

    // STEP 2: Create the current frame
    const lights = allOff();

    // Draw all settled blocks from grid
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 10; col++) {
        if (grid[row][col] !== null) {
          const index = row * 10 + col;
          lights[index] = grid[row][col]!;
        }
      }
    }

    // STEP 3: Draw falling piece
    if (pieceNum < pieces.length) {
      const piece = pieces[pieceNum];

      // Calculate landing row for this piece (where it will stop)
      let landRow = 3; // Start with bottom row

      // Check each column of the 3-wide piece
      for (let i = 0; i < 3; i++) {
        const col = piece.col + i;
        if (col < 10) {
          // Find the first occupied cell in this column from bottom up
          for (let checkRow = 3; checkRow >= 0; checkRow--) {
            if (grid[checkRow][col] !== null) {
              // Found a block! Land on the row above it
              landRow = Math.min(landRow, checkRow - 1);
              break;
            }
          }
        }
      }

      // Make sure we don't go above the grid
      landRow = Math.max(0, landRow);

      // Piece falls over 35 frames (0-34), lands on frame 35+
      if (cycleFrame < 35) {
        // Calculate which row the piece is at (0, 1, 2, or 3)
        const fallProgress = Math.floor(cycleFrame / 10); // 0-9: row 0, 10-19: row 1, etc.
        const pieceRow = Math.min(fallProgress, landRow); // Stop at landing row

        // Draw the 3-wide piece
        for (let i = 0; i < 3; i++) {
          const col = piece.col + i;
          if (col < 10 && pieceRow < 4) {
            const index = pieceRow * 10 + col;
            // Only draw if space is empty
            if (
              lights[index][0] === 0 &&
              lights[index][1] === 0 &&
              lights[index][2] === 0
            ) {
              lights[index] = piece.color;
            }
          }
        }
      }

      // STEP 4: Lock piece into grid on frame 35
      if (cycleFrame === 35) {
        for (let i = 0; i < 3; i++) {
          const col = piece.col + i;
          if (col < 10 && landRow >= 0 && landRow < 4) {
            // Add to grid if empty
            if (grid[landRow][col] === null) {
              grid[landRow][col] = piece.color;
            }
          }
        }
        // Move to next piece
        pieceNum++;
      }
    }

    frames.push(lights);
  }

  return {
    name: "Tetris",
    frames,
    frameDuration: 80,
    loop: true,
  };
}

/**
 * Fireworks - bursting explosions
 */
export function fireworksAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 50;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Multiple fireworks at different phases
    const fireworks = [
      { startFrame: 0, col: 2, row: 1.5, color: [255, 0, 0] as RGB },
      { startFrame: 15, col: 7, row: 2, color: [0, 255, 0] as RGB },
      { startFrame: 30, col: 5, row: 1, color: [0, 150, 255] as RGB },
    ];

    fireworks.forEach((fw) => {
      const age = frame - fw.startFrame;
      if (age >= 0 && age < 20) {
        const radius = (age / 20) * 3;
        const intensity = 1 - age / 20;

        for (let i = 0; i < 40; i++) {
          const row = Math.floor(i / 10);
          const col = i % 10;

          const distance = Math.sqrt(
            Math.pow(row - fw.row, 2) + Math.pow((col - fw.col) * 0.5, 2)
          );

          if (Math.abs(distance - radius) < 0.5) {
            const brightness =
              intensity * (1 - Math.abs(distance - radius) * 2);
            lights[i] = [
              Math.round(fw.color[0] * brightness),
              Math.round(fw.color[1] * brightness),
              Math.round(fw.color[2] * brightness),
            ];
          }
        }
      }
    });

    frames.push(lights);
  }

  return {
    name: "Fireworks",
    frames,
    frameDuration: 80,
    loop: true,
  };
}

/**
 * Aurora Borealis - flowing northern lights
 */
export function auroraAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 60;

  for (let frame = 0; frame < numFrames; frame++) {
    const lights: LightArray = [];

    for (let i = 0; i < 40; i++) {
      const row = Math.floor(i / 10);
      const col = i % 10;

      // Multiple sine waves for organic movement
      const wave1 = Math.sin((col + frame) * 0.3) * 0.5 + 0.5;
      const wave2 = Math.sin((col - frame * 0.5) * 0.2 + row) * 0.5 + 0.5;
      const wave3 = Math.sin((frame + row * 2) * 0.15) * 0.3 + 0.7;

      const combined = ((wave1 + wave2) / 2) * wave3;

      // Aurora colors: green, blue, purple
      const hue = 120 + combined * 60 + Math.sin(frame * 0.1) * 30;
      const rgb = hslToRgb(hue, 80, 40 + combined * 30);

      lights.push(rgb);
    }

    frames.push(lights);
  }

  return {
    name: "Aurora",
    frames,
    frameDuration: 100,
    loop: true,
  };
}

/**
 * Equalizer Bars - music visualizer style
 */
export function equalizerAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 60;

  // Each column is a frequency band
  const barHeights = Array(10).fill(0);

  for (let frame = 0; frame < numFrames; frame++) {
    const lights = allOff();

    // Update bar heights with random variation (simulating music)
    for (let col = 0; col < 10; col++) {
      const target = Math.random();
      barHeights[col] = barHeights[col] * 0.7 + target * 0.3; // Smooth transition
    }

    // Draw bars
    for (let col = 0; col < 10; col++) {
      const height = Math.floor(barHeights[col] * 4); // 0 to 4

      for (let row = 3; row >= 0; row--) {
        const index = row * 10 + col;
        const rowFromBottom = 3 - row;

        if (rowFromBottom < height) {
          // Color based on height: green at bottom, yellow middle, red top
          let color: RGB;
          if (rowFromBottom === 0) {
            color = [0, 255, 0]; // Green
          } else if (rowFromBottom === 1) {
            color = [150, 255, 0]; // Yellow-green
          } else if (rowFromBottom === 2) {
            color = [255, 255, 0]; // Yellow
          } else {
            color = [255, 100, 0]; // Orange-red
          }

          lights[index] = color;
        }
      }
    }

    frames.push(lights);
  }

  return {
    name: "Equalizer",
    frames,
    frameDuration: 60,
    loop: true,
  };
}

/**
 * Breathing Colors - smooth rainbow fade
 */
export function breathingColorsAnimation(): Animation {
  const frames: LightArray[] = [];
  const numFrames = 180; // 3 seconds at 60fps

  for (let frame = 0; frame < numFrames; frame++) {
    const hue = (frame / numFrames) * 360;
    const intensity = Math.sin((frame / numFrames) * Math.PI * 2) * 0.2 + 0.8;

    const baseColor = hslToRgb(hue, 80, 50);
    const lights = solidColor(
      Math.round(baseColor[0] * intensity),
      Math.round(baseColor[1] * intensity),
      Math.round(baseColor[2] * intensity)
    );

    frames.push(lights);
  }

  return {
    name: "Breathing Colors",
    frames,
    frameDuration: 50,
    loop: true,
  };
}

/**
 * Ultimate Light Show - combines multiple animations in sequence
 */
export function ultimateLightShow(): Animation {
  const sequence = [
    breathingColorsAnimation(),
    digitalWaterfallAnimation(),
    fireAnimation(),
    lightningStormAnimation(),
    matrixRainAnimation(),
    tetrisAnimation(),
    knightRiderAnimation(),
    fireworksAnimation(),
    auroraAnimation(),
  ];

  // Take subset of frames from each animation
  const framesPerAnimation = 40;
  const allFrames: LightArray[] = [];

  sequence.forEach((anim) => {
    const framesToTake = Math.min(framesPerAnimation, anim.frames.length);
    allFrames.push(...anim.frames.slice(0, framesToTake));
  });

  return {
    name: "Ultimate Light Show",
    frames: allFrames,
    frameDuration: 80,
    loop: true,
  };
}

// Helper function to convert HSL to RGB
function hslToRgb(h: number, s: number, l: number): RGB {
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let r = 0,
    g = 0,
    b = 0;

  if (h >= 0 && h < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (h >= 60 && h < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (h >= 120 && h < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (h >= 180 && h < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (h >= 240 && h < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (h >= 300 && h < 360) {
    r = c;
    g = 0;
    b = x;
  }

  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}
