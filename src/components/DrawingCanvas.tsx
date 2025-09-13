import { useRef, useEffect, useState, useCallback } from "react";

interface Point {
  x: number;
  y: number;
}

interface DrawingStroke {
  id: string;
  points: Point[];
  color: string;
  width: number;
  timestamp: number;
}

interface CursorPosition {
  userId: string;
  x: number;
  y: number;
  color: string;
}

interface DrawingCanvasProps {
  width: number;
  height: number;
  strokeWidth: number;
  strokeColor: string;
  onStrokeStart?: (stroke: DrawingStroke) => void;
  onStrokeUpdate?: (stroke: DrawingStroke) => void;
  onStrokeEnd?: (stroke: DrawingStroke) => void;
  onCursorMove?: (position: Point) => void;
  remoteStrokes?: DrawingStroke[];
  remoteCursors?: CursorPosition[];
  isDrawingEnabled?: boolean;
}

export const DrawingCanvas = ({
  width,
  height,
  strokeWidth,
  strokeColor,
  onStrokeStart,
  onStrokeUpdate,
  onStrokeEnd,
  onCursorMove,
  remoteStrokes = [],
  remoteCursors = [],
  isDrawingEnabled = true,
}: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<DrawingStroke | null>(null);
  const [allStrokes, setAllStrokes] = useState<DrawingStroke[]>([]);

  // Redraw all strokes
  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw all completed strokes (local + remote)
    const allStrokesToDraw = [...allStrokes, ...remoteStrokes];
    
    allStrokesToDraw.forEach((stroke) => {
      if (stroke.points.length < 2) return;

      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      
      ctx.stroke();
    });

    // Draw current stroke being drawn
    if (currentStroke && currentStroke.points.length > 1) {
      ctx.strokeStyle = currentStroke.color;
      ctx.lineWidth = currentStroke.width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.beginPath();
      ctx.moveTo(currentStroke.points[0].x, currentStroke.points[0].y);
      
      for (let i = 1; i < currentStroke.points.length; i++) {
        ctx.lineTo(currentStroke.points[i].x, currentStroke.points[i].y);
      }
      
      ctx.stroke();
    }
  }, [allStrokes, remoteStrokes, currentStroke, width, height]);

  // Get point from mouse/touch event
  const getPoint = useCallback((event: MouseEvent | TouchEvent): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if (event instanceof TouchEvent) {
      const touch = event.touches[0] || event.changedTouches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    } else {
      return {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY,
      };
    }
  }, []);

  // Start drawing
  const startDrawing = useCallback((event: MouseEvent | TouchEvent) => {
    if (!isDrawingEnabled) return;
    
    event.preventDefault();
    const point = getPoint(event);
    
    const newStroke: DrawingStroke = {
      id: `stroke_${Date.now()}_${Math.random()}`,
      points: [point],
      color: strokeColor,
      width: strokeWidth,
      timestamp: Date.now(),
    };

    setCurrentStroke(newStroke);
    setIsDrawing(true);
    onStrokeStart?.(newStroke);
  }, [isDrawingEnabled, getPoint, strokeColor, strokeWidth, onStrokeStart]);

  // Continue drawing
  const continueDrawing = useCallback((event: MouseEvent | TouchEvent) => {
    if (!isDrawing || !currentStroke || !isDrawingEnabled) return;
    
    event.preventDefault();
    const point = getPoint(event);
    
    const updatedStroke = {
      ...currentStroke,
      points: [...currentStroke.points, point],
    };
    
    setCurrentStroke(updatedStroke);
    onStrokeUpdate?.(updatedStroke);
  }, [isDrawing, currentStroke, isDrawingEnabled, getPoint, onStrokeUpdate]);

  // Stop drawing
  const stopDrawing = useCallback((event: MouseEvent | TouchEvent) => {
    if (!isDrawing || !currentStroke) return;
    
    event.preventDefault();
    
    setAllStrokes(prev => [...prev, currentStroke]);
    setIsDrawing(false);
    onStrokeEnd?.(currentStroke);
    setCurrentStroke(null);
  }, [isDrawing, currentStroke, onStrokeEnd]);

  // Handle cursor movement
  const handleCursorMove = useCallback((event: MouseEvent) => {
    if (!isDrawingEnabled) return;
    
    const point = getPoint(event);
    onCursorMove?.(point);
  }, [isDrawingEnabled, getPoint, onCursorMove]);

  // Clear canvas
  const clearCanvas = useCallback(() => {
    setAllStrokes([]);
    setCurrentStroke(null);
    redrawCanvas();
  }, [redrawCanvas]);

  // Expose clear function
  useEffect(() => {
    (window as any).clearWhiteboardCanvas = clearCanvas;
    return () => {
      delete (window as any).clearWhiteboardCanvas;
    };
  }, [clearCanvas]);

  // Set up event listeners
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Mouse events
    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", continueDrawing);
    canvas.addEventListener("mousemove", handleCursorMove);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mouseout", stopDrawing);

    // Touch events
    canvas.addEventListener("touchstart", startDrawing);
    canvas.addEventListener("touchmove", continueDrawing);
    canvas.addEventListener("touchend", stopDrawing);
    canvas.addEventListener("touchcancel", stopDrawing);

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", continueDrawing);
      canvas.removeEventListener("mousemove", handleCursorMove);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mouseout", stopDrawing);
      canvas.removeEventListener("touchstart", startDrawing);
      canvas.removeEventListener("touchmove", continueDrawing);
      canvas.removeEventListener("touchend", stopDrawing);
      canvas.removeEventListener("touchcancel", stopDrawing);
    };
  }, [startDrawing, continueDrawing, stopDrawing, handleCursorMove]);

  // Redraw when dependencies change
  useEffect(() => {
    redrawCanvas();
  }, [redrawCanvas]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="whiteboard-canvas border border-border rounded-lg"
        style={{ width: "100%", height: "100%" }}
      />
      
      {/* Remote cursors */}
      {remoteCursors.map((cursor) => (
        <div
          key={cursor.userId}
          className="drawing-cursor"
          style={{
            left: `${(cursor.x / width) * 100}%`,
            top: `${(cursor.y / height) * 100}%`,
            backgroundColor: cursor.color,
          }}
        />
      ))}
    </div>
  );
};