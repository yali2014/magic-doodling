
import React, { forwardRef, useEffect, useRef, useState, useImperativeHandle } from 'react';
import { ToolType, DrawingPath } from '../../types';

interface DrawingCanvasProps {
  tool: ToolType;
  color: string;
  strokeWidth: number;
}

export interface DrawingCanvasHandle {
  clear: () => void;
  undo: () => void;
  getDataUrl: () => string;
  loadImage: (url: string) => void;
  setZoom: (delta: number) => void;
}

const DrawingCanvas = forwardRef<DrawingCanvasHandle, DrawingCanvasProps>(({ tool, color, strokeWidth }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  
  // Paths are stored in logical (CSS) pixels for easy mapping
  const pathsRef = useRef<DrawingPath[]>([]);
  const currentPathRef = useRef<DrawingPath | null>(null);
  const backgroundImageRef = useRef<HTMLImageElement | null>(null);
  
  // Offscreen layer for crisp ink and perfect erasing
  const inkLayerRef = useRef<HTMLCanvasElement | null>(null);

  const getDpr = () => window.devicePixelRatio || 1;

  // Syncs the internal buffer to the actual screen pixels
  const syncBuffers = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = getDpr();
    const rect = canvas.getBoundingClientRect();
    
    // Set display size (logical pixels)
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    // Set internal resolution (physical pixels)
    const newWidth = Math.floor(rect.width * dpr);
    const newHeight = Math.floor(rect.height * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
    }

    if (!inkLayerRef.current) {
      inkLayerRef.current = document.createElement('canvas');
    }
    const layer = inkLayerRef.current;
    if (layer.width !== newWidth || layer.height !== newHeight) {
      layer.width = newWidth;
      layer.height = newHeight;
    }
  };

  const drawAll = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = getDpr();
    const layer = inkLayerRef.current;
    if (!layer) return;
    const lctx = layer.getContext('2d');
    if (!lctx) return;

    // 1. Draw to the Offscreen Ink Layer
    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, layer.width, layer.height);
    lctx.scale(dpr, dpr);

    const renderPath = (path: DrawingPath, target: CanvasRenderingContext2D) => {
      if (path.points.length < 2) return;
      target.save();
      target.beginPath();
      target.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i++) {
        target.lineTo(path.points[i].x, path.points[i].y);
      }
      target.lineCap = 'round';
      target.lineJoin = 'round';
      
      if (path.tool === 'eraser') {
        target.globalCompositeOperation = 'destination-out';
        target.lineWidth = path.width * 2;
        target.globalAlpha = 1;
      } else {
        target.globalCompositeOperation = 'source-over';
        target.strokeStyle = path.color;
        target.lineWidth = path.width;
        target.globalAlpha = path.globalAlpha;
        target.shadowBlur = path.shadowBlur;
        target.shadowColor = path.color;
      }
      target.stroke();
      target.restore();
    };

    pathsRef.current.forEach(p => renderPath(p, lctx));
    if (currentPathRef.current) renderPath(currentPathRef.current, lctx);

    // 2. Composite to the Main View
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fill white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw background image if any (centered and scaled)
    if (backgroundImageRef.current) {
      const img = backgroundImageRef.current;
      const logW = canvas.width / dpr;
      const logH = canvas.height / dpr;
      const imgScale = Math.min(logW / img.width, logH / img.height);
      const ix = (logW - img.width * imgScale) / 2;
      const iy = (logH - img.height * imgScale) / 2;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.drawImage(img, ix, iy, img.width * imgScale, img.height * imgScale);
      ctx.restore();
    }

    // Draw the Ink Layer
    ctx.drawImage(layer, 0, 0);
  };

  useImperativeHandle(ref, () => ({
    clear: () => {
      pathsRef.current = [];
      backgroundImageRef.current = null;
      drawAll();
    },
    undo: () => {
      pathsRef.current.pop();
      drawAll();
    },
    getDataUrl: () => {
      const canvas = canvasRef.current;
      if (!canvas) return '';
      return canvas.toDataURL('image/png');
    },
    loadImage: (url: string) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        backgroundImageRef.current = img;
        drawAll();
      };
      img.src = url;
    },
    setZoom: () => {} // Kept simple for kids
  }));

  const getEventCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    // CRITICAL: Get the absolute screen position of the canvas
    const rect = canvas.getBoundingClientRect();

    let cx, cy;
    if ('touches' in e) {
      // Use the first touch point
      cx = e.touches[0].clientX;
      cy = e.touches[0].clientY;
    } else {
      cx = (e as React.MouseEvent).clientX;
      cy = (e as React.MouseEvent).clientY;
    }

    // Map screen coordinates directly to the logical (CSS) pixels of the canvas
    return {
      x: cx - rect.left,
      y: cy - rect.top
    };
  };

  const startInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (tool === 'move') return;
    
    // Prevent scrolling/panning behavior while drawing
    if (e.cancelable) e.preventDefault();

    const pos = getEventCoords(e);
    setIsDrawing(true);
    
    // Map tool properties
    let vWidth = strokeWidth;
    let alpha = 1;
    let blur = 0;

    if (tool === 'marker') {
      vWidth = strokeWidth * 1.5;
    } else if (tool === 'crayon') {
      vWidth = strokeWidth * 0.8;
      alpha = 0.6;
      blur = 1;
    } else if (tool === 'brush') {
      vWidth = strokeWidth * 2.5;
      alpha = 0.35;
      blur = 12;
    } else if (tool === 'eraser') {
      vWidth = strokeWidth * 2;
    }

    currentPathRef.current = {
      points: [pos],
      color: color,
      width: vWidth,
      tool: tool,
      globalAlpha: alpha,
      shadowBlur: blur
    };
    drawAll();
  };

  const moveInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !currentPathRef.current) return;
    if (e.cancelable) e.preventDefault();
    
    const pos = getEventCoords(e);
    currentPathRef.current.points.push(pos);
    drawAll();
  };

  const stopInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (isDrawing && currentPathRef.current) {
      pathsRef.current.push(currentPathRef.current);
      currentPathRef.current = null;
      setIsDrawing(false);
      drawAll();
    }
  };

  useEffect(() => {
    const onResize = () => {
      syncBuffers();
      drawAll();
    };
    window.addEventListener('resize', onResize);
    // Initial sync
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Force a redraw when tool settings change
  useEffect(() => {
    drawAll();
  }, [tool, color, strokeWidth]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-slate-100 flex items-center justify-center p-0 m-0">
      <canvas
        ref={canvasRef}
        className="touch-none block w-full h-full cursor-crosshair bg-white"
        onMouseDown={startInteraction}
        onMouseMove={moveInteraction}
        onMouseUp={stopInteraction}
        onMouseLeave={stopInteraction}
        onTouchStart={startInteraction}
        onTouchMove={moveInteraction}
        onTouchEnd={stopInteraction}
        onTouchCancel={stopInteraction}
      />
    </div>
  );
});

export default DrawingCanvas;
