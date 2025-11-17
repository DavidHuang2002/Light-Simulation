# LED Building Simulator

A web-based simulation for visualizing LED light installations on building windows. This project simulates a 4x10 grid of windows that can be individually controlled with RGB colors, supporting both static patterns and animated sequences.

## Project Overview

This simulator helps visualize how LED installations on building windows will look before deployment. It provides:
- Real-time visualization of 40 windows (4 rows × 10 columns)
- Static color patterns
- Frame-by-frame animations with playback controls
- Performance monitoring
- Extensible architecture for custom patterns and animations

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the simulator.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
light-them-up/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── WindowGrid.tsx        # Grid display component
│   ├── AnimationPlayer.tsx   # Animation playback controls
│   └── PerformanceMonitor.tsx # FPS and performance tracking
├── hooks/
│   └── useAnimation.ts       # Animation state management hook
├── types/
│   └── led.ts                # TypeScript type definitions
└── utils/
    ├── testPatterns.ts       # Static pattern generators
    ├── animations.ts         # Pre-built animations
    └── animationHelpers.ts   # Animation utility functions
```

## Core Concepts

### RGB Array Format

The building is represented as a flat array of 40 RGB tuples:

```typescript
type RGB = [number, number, number];  // [red, green, blue], each 0-255
type LightArray = RGB[40];            // 40 windows

// Index mapping:
// 0-9   = Row 1 (top)
// 10-19 = Row 2
// 20-29 = Row 3
// 30-39 = Row 4 (bottom)
```

### Static Patterns

Create static patterns by defining an array of 40 RGB values:

```typescript
import { LightArray, RGB } from '@/types/led';

// All windows red
const redPattern: LightArray = Array(40).fill([255, 0, 0]);

// Checkerboard pattern
const checkerboard = checkerboard([255, 0, 0], [0, 0, 255]);
```

### Animations

Animations are sequences of frames with timing:

```typescript
interface Animation {
  name: string;           // Display name
  frames: LightArray[];   // Array of frames
  frameDuration: number;  // Milliseconds per frame
  loop?: boolean;         // Auto-loop (default: true)
}
```

## Usage Examples

### Creating a Custom Static Pattern

```typescript
import { LightArray } from '@/types/led';

function myCustomPattern(): LightArray {
  return Array.from({ length: 40 }, (_, i) => {
    const row = Math.floor(i / 10);
    const col = i % 10;
    
    // Create a gradient based on column
    const intensity = (col / 9) * 255;
    return [intensity, 0, 255 - intensity];
  });
}
```

### Creating a Custom Animation

```typescript
import { Animation, LightArray } from '@/types/led';
import { allOff } from '@/utils/testPatterns';

function myCustomAnimation(): Animation {
  const frames: LightArray[] = [];
  
  // Create 10 frames
  for (let frame = 0; frame < 10; frame++) {
    const lights = allOff();
    
    // Light up windows based on frame
    for (let i = 0; i < 40; i++) {
      if (i % frame === 0) {
        lights[i] = [255, 255, 0]; // Yellow
      }
    }
    
    frames.push(lights);
  }
  
  return {
    name: 'My Custom Animation',
    frames,
    frameDuration: 100,
    loop: true,
  };
}
```

### Using Animation Helpers

```typescript
import { generateFrames, getRowIndices, setWindows } from '@/utils/animationHelpers';
import { allOff } from '@/utils/testPatterns';

// Create an animation where rows light up in sequence
const frames = Array.from({ length: 4 }, (_, row) => {
  const frame = allOff();
  const rowIndices = getRowIndices(row);
  return setWindows(frame, rowIndices, [255, 0, 0]);
});
```

## API Reference

### WindowGrid Component

```typescript
<WindowGrid 
  lights={lightArray}           // Required: Array of 40 RGB values
  highlightWindow={2}            // Optional: Index to highlight with glow
  glowColor="rgba(0,255,0,0.8)" // Optional: Glow color
  className="custom-class"       // Optional: Additional CSS classes
/>
```

### AnimationPlayer Component

```typescript
<AnimationPlayer 
  animation={myAnimation}  // Required: Animation object or null
  className="custom-class" // Optional: Additional CSS classes
/>
```

### useAnimation Hook

```typescript
const {
  isPlaying,      // boolean: Playback state
  currentFrame,   // number: Current frame index
  currentLights,  // LightArray: Current frame data
  speed,          // number: Playback speed multiplier
  play,           // () => void: Start playback
  pause,          // () => void: Pause playback
  stop,           // () => void: Stop and reset
  setSpeed,       // (speed: number) => void: Set speed (0.1-5.0)
  setFrame,       // (index: number) => void: Jump to frame
} = useAnimation(animation);
```

## Utility Functions

### Pattern Generators (`utils/testPatterns.ts`)

- `solidColor(r, g, b)` - All windows same color
- `allOff()` - All windows off
- `rainbow()` - Rainbow pattern
- `checkerboard(color1, color2)` - Alternating colors
- `horizontalGradient(color1, color2)` - Horizontal gradient
- `verticalGradient(color1, color2)` - Vertical gradient
- `selectWindows(indices, color)` - Light specific windows

### Pre-built Animations (`utils/animations.ts`)

- `waveAnimation()` - Wave moving across building
- `blinkAnimation()` - Simple blink on/off
- `rainbowCycleAnimation()` - Rotating rainbow
- `scanAnimation()` - Line scanning down rows
- `chaseAnimation()` - Lights chasing around
- `sparkleAnimation()` - Random twinkling
- `fadeAnimation(color1, color2)` - Smooth color transition

### Animation Helpers (`utils/animationHelpers.ts`)

- `mapWindows(fn)` - Apply function to each window
- `generateFrames(count, fn)` - Generate frames programmatically
- `transitionAnimation(patterns, steps, duration)` - Smooth transitions
- `reverseAnimation(animation)` - Play animation backwards
- `pingPongAnimation(animation)` - Play forward then backward
- `concatenateAnimations(name, animations)` - Combine animations
- `getRowIndices(row)` - Get window indices for a row
- `getColumnIndices(col)` - Get window indices for a column
- `getRectangleIndices(r1, c1, r2, c2)` - Get windows in rectangle
- `interpolateColor(color1, color2, t)` - Blend two colors
- `adjustBrightness(color, factor)` - Scale color brightness

## Features

### Static Mode
- Select from pre-defined patterns
- Instant visualization
- Optional glow effect on selected windows

### Animation Mode
- Play/pause/stop controls
- Adjustable playback speed (0.1x - 5.0x)
- Frame counter
- Real-time FPS display
- Multiple pre-built animations

### Performance Monitor
- Real-time FPS counter
- Frame time measurement
- Color-coded performance indicators
- Toggle on/off as needed

## Extending the Simulator

### Adding New Patterns

1. Create a function in `utils/testPatterns.ts`:

```typescript
export function myPattern(): LightArray {
  // Your pattern logic
  return lights;
}
```

2. Import and add to the patterns object in `app/page.tsx`:

```typescript
const patterns = {
  'My Pattern': myPattern(),
  // ... other patterns
};
```

### Adding New Animations

1. Create a function in `utils/animations.ts`:

```typescript
export function myAnimation(): Animation {
  // Your animation logic
  return { name, frames, frameDuration, loop };
}
```

2. Import and add to the animations object in `app/page.tsx`:

```typescript
const animations = {
  'My Animation': myAnimation(),
  // ... other animations
};
```

### Future Extensibility

The component architecture is designed for easy extension:

- **File Upload**: Add a file input to load custom RGB arrays
- **Color Picker**: Add UI for interactive pattern creation
- **Timeline Editor**: Build a frame-by-frame editor
- **Real-time Control**: Connect to WebSocket for live control
- **Export**: Save animations as JSON or video files
- **3D View**: Add perspective rendering for realistic preview

## Technical Details

### Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks

### Performance
- Smooth 60 FPS animations
- Efficient re-rendering with React memoization
- Minimal bundle size
- Responsive design

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- Hardware acceleration recommended for smooth animations

## Development Notes

### Code Quality
- Full TypeScript coverage
- ESLint configured
- Component documentation
- Type-safe APIs

### Best Practices
- Modular component architecture
- Separation of concerns
- Reusable utility functions
- Clean, maintainable code

## License

MIT License - Feel free to use this project for your LED installations!

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Keep code modular and well-documented
2. Follow existing code style
3. Add comments for complex logic
4. Test thoroughly before submitting

## Support

For questions or issues, please open an issue on GitHub.

---

Built with ❤️ for the LED building installation project
