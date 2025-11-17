/**
 * PerformanceMonitor Component
 * 
 * Displays real-time performance metrics including FPS and frame time.
 * Useful for debugging and ensuring smooth animations.
 */

'use client';

import React, { useEffect, useState, useRef } from 'react';

interface PerformanceMonitorProps {
  /** Whether to show the monitor */
  show?: boolean;
  /** Position of the monitor on screen */
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ 
  show = true,
  position = 'top-right' 
}) => {
  const [fps, setFps] = useState(0);
  const [frameTime, setFrameTime] = useState(0);
  const frameCountRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!show) return;

    const measurePerformance = () => {
      const now = performance.now();
      const delta = now - lastTimeRef.current;
      
      frameCountRef.current++;

      // Update metrics every second
      if (delta >= 1000) {
        const currentFps = Math.round((frameCountRef.current * 1000) / delta);
        const avgFrameTime = delta / frameCountRef.current;
        
        setFps(currentFps);
        setFrameTime(Math.round(avgFrameTime * 100) / 100);
        
        frameCountRef.current = 0;
        lastTimeRef.current = now;
      }

      animationFrameRef.current = requestAnimationFrame(measurePerformance);
    };

    animationFrameRef.current = requestAnimationFrame(measurePerformance);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [show]);

  if (!show) return null;

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  const getFpsColor = (fps: number) => {
    if (fps >= 50) return 'text-green-600';
    if (fps >= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div 
      className={`absolute ${positionClasses[position]} z-50 bg-black/80 text-white px-3 py-2 rounded-lg text-xs font-mono`}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="text-gray-400">FPS:</span>
          <span className={`font-bold ${getFpsColor(fps)}`}>{fps}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400">Frame:</span>
          <span className="text-white">{frameTime}ms</span>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMonitor;


