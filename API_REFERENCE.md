# API Reference

Quick reference guide for the LED Building Simulator API.

## Table of Contents
- [Types](#types)
- [Components](#components)
- [Hooks](#hooks)
- [Utilities](#utilities)

## Types

### RGB
```typescript
type RGB = [number, number, number];
```
Red, Green, Blue values (0-255).

### LightArray
```typescript
type LightArray = RGB[40];
```
Array of 40 RGB values representing all windows.

### Animation
```typescript
interface Animation {
  name: string;
  frames: LightArray[];
  frameDuration: number;
  loop?: boolean;
}
```

### AnimationState
```typescript
interface AnimationState {
  isPlaying: boolean;
  currentFrame: number;
  currentLights: LightArray;
  speed: number;
}
```

## Components

### WindowGrid

Displays the 4x10 grid of windows.

**Props:**
```typescript
interface WindowGridProps {
  lights: RGB[];              // Required
  highlightWindow?: number;   // Optional
  glowColor?: string;         // Optional
  className?: string;         // Optional
}
```

**Example:**
```tsx
<WindowGrid 
  lights={myLightArray} 
  highlightWindow={5}
  glowColor="rgba(255, 0, 0, 0.8)"
/>
```

### AnimationPlayer

Displays animation with playback controls.

**Props:**
```typescript
interface AnimationPlayerProps {
  animation: Animation | null;  // Required
  className?: string;           // Optional
}
```

**Example:**
```tsx
<AnimationPlayer animation={waveAnimation()} />
```

### PerformanceMonitor

Displays FPS and frame time metrics.

**Props:**
```typescript
interface PerformanceMonitorProps {
  show?: boolean;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}
```

**Example:**
```tsx
<PerformanceMonitor show={true} position="top-right" />
```

## Hooks

### useAnimation

Manages animation playback state.

**Signature:**
```typescript
function useAnimation(animation: Animation | null): UseAnimationReturn
```

**Returns:**
```typescript
interface UseAnimationReturn {
  isPlaying: boolean;
  currentFrame: number;
  currentLights: LightArray;
  speed: number;
  play: () => void;
  pause: () => void;
  stop: () => void;
  setSpeed: (speed: number) => void;
  setFrame: (frameIndex: number) => void;
}
```

**Example:**
```typescript
const { isPlaying, currentLights, play, pause } = useAnimation(myAnimation);
```

## Utilities

### Pattern Generators (testPatterns.ts)

#### solidColor
```typescript
function solidColor(r: number, g: number, b: number): LightArray
```
Creates pattern with all windows the same color.

#### allOff
```typescript
function allOff(): LightArray
```
All windows off (black).

#### rainbow
```typescript
function rainbow(): LightArray
```
Rainbow pattern across all windows.

#### checkerboard
```typescript
function checkerboard(color1: RGB, color2: RGB): LightArray
```
Alternating checkerboard pattern.

#### horizontalGradient
```typescript
function horizontalGradient(color1: RGB, color2: RGB): LightArray
```
Left-to-right gradient.

#### verticalGradient
```typescript
function verticalGradient(color1: RGB, color2: RGB): LightArray
```
Top-to-bottom gradient.

#### selectWindows
```typescript
function selectWindows(indices: number[], color: RGB): LightArray
```
Lights only specified windows.

### Animations (animations.ts)

#### waveAnimation
```typescript
function waveAnimation(): Animation
```
Wave effect moving across the building.

#### blinkAnimation
```typescript
function blinkAnimation(): Animation
```
Simple on/off blinking.

#### rainbowCycleAnimation
```typescript
function rainbowCycleAnimation(): Animation
```
Rotating rainbow colors.

#### scanAnimation
```typescript
function scanAnimation(): Animation
```
Scanning line moving down rows.

#### chaseAnimation
```typescript
function chaseAnimation(): Animation
```
Lights chasing around the grid.

#### sparkleAnimation
```typescript
function sparkleAnimation(): Animation
```
Random twinkling lights.

#### fadeAnimation
```typescript
function fadeAnimation(color1: RGB, color2: RGB): Animation
```
Smooth fade between two colors.

### Animation Helpers (animationHelpers.ts)

#### createAnimation
```typescript
function createAnimation(
  name: string,
  frames: LightArray[],
  frameDuration: number,
  loop?: boolean
): Animation
```
Creates animation object from frames.

#### mapWindows
```typescript
function mapWindows(
  fn: (row: number, col: number, index: number) => RGB
): LightArray
```
Applies function to each window to create frame.

#### generateFrames
```typescript
function generateFrames(
  numFrames: number,
  fn: (frameIndex: number, row: number, col: number, windowIndex: number) => RGB
): LightArray[]
```
Generates multiple frames programmatically.

#### transitionAnimation
```typescript
function transitionAnimation(
  patterns: LightArray[],
  stepsPerTransition: number,
  frameDuration: number
): Animation
```
Creates smooth transitions between patterns.

#### reverseAnimation
```typescript
function reverseAnimation(animation: Animation): Animation
```
Reverses animation playback order.

#### pingPongAnimation
```typescript
function pingPongAnimation(animation: Animation): Animation
```
Plays animation forward then backward.

#### concatenateAnimations
```typescript
function concatenateAnimations(
  name: string,
  animations: Animation[]
): Animation
```
Combines multiple animations into one.

#### setWindows
```typescript
function setWindows(
  baseFrame: LightArray,
  windowIndices: number[],
  color: RGB
): LightArray
```
Sets specific windows to a color in a frame.

#### getRowIndices
```typescript
function getRowIndices(row: number): number[]
```
Returns window indices for a row (0-3).

#### getColumnIndices
```typescript
function getColumnIndices(col: number): number[]
```
Returns window indices for a column (0-9).

#### getRectangleIndices
```typescript
function getRectangleIndices(
  startRow: number,
  startCol: number,
  endRow: number,
  endCol: number
): number[]
```
Returns window indices in a rectangular region.

#### interpolateColor
```typescript
function interpolateColor(color1: RGB, color2: RGB, t: number): RGB
```
Blends two colors. `t` ranges from 0 (color1) to 1 (color2).

#### adjustBrightness
```typescript
function adjustBrightness(color: RGB, factor: number): RGB
```
Multiplies color values by factor (0.0 = black, 1.0 = original, >1.0 = brighter).

### Validation Functions (led.ts)

#### isValidRGB
```typescript
function isValidRGB(rgb: RGB): boolean
```
Validates RGB tuple has values 0-255.

#### isValidLightArray
```typescript
function isValidLightArray(lights: RGB[]): boolean
```
Validates light array has 40 valid RGB values.

#### isValidAnimation
```typescript
function isValidAnimation(animation: Animation): boolean
```
Validates animation has valid frames and settings.

#### rgbToString
```typescript
function rgbToString(rgb: RGB): string
```
Converts RGB tuple to CSS color string: `"rgb(r, g, b)"`.

## Window Index Reference

Windows are indexed 0-39 in a flat array:

```
Row 0:  [0] [1] [2] [3] [4] [5] [6] [7] [8] [9]
Row 1: [10][11][12][13][14][15][16][17][18][19]
Row 2: [20][21][22][23][24][25][26][27][28][29]
Row 3: [30][31][32][33][34][35][36][37][38][39]
```

**Convert between index and position:**
```typescript
// Index to row/col
const row = Math.floor(index / 10);  // 0-3
const col = index % 10;               // 0-9

// Row/col to index
const index = row * 10 + col;
```

## Common Patterns

### Create Solid Color
```typescript
const red = solidColor(255, 0, 0);
```

### Light Specific Windows
```typescript
const lights = selectWindows([0, 2, 5, 8], [255, 255, 0]);
```

### Light Entire Row
```typescript
const row2 = setWindows(allOff(), getRowIndices(2), [0, 255, 0]);
```

### Light Entire Column
```typescript
const col5 = setWindows(allOff(), getColumnIndices(5), [0, 0, 255]);
```

### Create Custom Frame
```typescript
const frame = mapWindows((row, col, index) => {
  if (row === 0) return [255, 0, 0];  // Top row red
  if (col === 0) return [0, 255, 0];  // Left column green
  return [0, 0, 0];                    // Rest off
});
```

### Generate Simple Animation
```typescript
const anim = {
  name: 'Test',
  frames: generateFrames(10, (frame, row, col, index) => {
    const intensity = (frame / 10) * 255;
    return [intensity, 0, 0];
  }),
  frameDuration: 100,
  loop: true,
};
```

---

For more detailed examples, see the [main README](./README.md).


