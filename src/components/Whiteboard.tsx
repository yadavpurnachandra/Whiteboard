import { useState, useEffect, useCallback } from "react";
import { DrawingCanvas } from "./DrawingCanvas";
import { Toolbar } from "./Toolbar";
import { useToast } from "@/hooks/use-toast";

interface WhiteboardProps {
  roomCode: string;
  onLeaveRoom: () => void;
}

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

// Mock data for demo - in real app this would come from Supabase
const mockUsers = [
  { id: "user1", color: "#3182ce" },
  { id: "user2", color: "#e53e3e" },
  { id: "user3", color: "#38a169" },
];

export const Whiteboard = ({ roomCode, onLeaveRoom }: WhiteboardProps) => {
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [strokeColor, setStrokeColor] = useState("#2d3748");
  const [userCount, setUserCount] = useState(1);
  const [remoteStrokes, setRemoteStrokes] = useState<DrawingStroke[]>([]);
  const [remoteCursors, setRemoteCursors] = useState<any[]>([]);
  const { toast } = useToast();

  // Canvas dimensions
  const canvasWidth = Math.max(window.innerWidth - 32, 800);
  const canvasHeight = Math.max(window.innerHeight - 160, 600);

  // Simulate user joining/leaving for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setUserCount(prev => {
        const change = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const newCount = Math.max(1, Math.min(8, prev + change));
        
        if (change > 0) {
          toast({
            title: "User joined",
            description: "Someone joined the whiteboard",
          });
        } else if (change < 0 && prev > 1) {
          toast({
            title: "User left", 
            description: "Someone left the whiteboard",
          });
        }
        
        return newCount;
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [toast]);

  // Simulate remote cursors for demo
  useEffect(() => {
    const interval = setInterval(() => {
      if (userCount > 1) {
        const numCursors = Math.min(userCount - 1, 3);
        const cursors = Array.from({ length: numCursors }, (_, i) => ({
          userId: `user${i + 2}`,
          x: Math.random() * canvasWidth,
          y: Math.random() * canvasHeight,
          color: mockUsers[i % mockUsers.length].color,
        }));
        setRemoteCursors(cursors);
      } else {
        setRemoteCursors([]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [userCount, canvasWidth, canvasHeight]);

  const handleStrokeStart = useCallback((stroke: DrawingStroke) => {
    // In real app: emit to Supabase real-time
    console.log("Stroke started:", stroke);
  }, []);

  const handleStrokeUpdate = useCallback((stroke: DrawingStroke) => {
    // In real app: emit to Supabase real-time
    console.log("Stroke updated:", stroke);
  }, []);

  const handleStrokeEnd = useCallback((stroke: DrawingStroke) => {
    // In real app: save to Supabase and emit to others
    console.log("Stroke completed:", stroke);
  }, []);

  const handleCursorMove = useCallback((position: Point) => {
    // In real app: emit cursor position to Supabase real-time
    // Throttled to avoid spam
  }, []);

  const handleClearCanvas = useCallback(() => {
    // Clear local canvas
    (window as any).clearWhiteboardCanvas?.();
    
    // In real app: emit clear event to Supabase
    setRemoteStrokes([]);
    
    toast({
      title: "Canvas cleared",
      description: "The whiteboard has been cleared for everyone",
    });
  }, [toast]);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onLeaveRoom();
    }
  }, [onLeaveRoom]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  return (
    <div className="h-screen bg-background overflow-hidden">
      <Toolbar
        strokeWidth={strokeWidth}
        onStrokeWidthChange={setStrokeWidth}
        currentColor={strokeColor}
        onColorChange={setStrokeColor}
        onClearCanvas={handleClearCanvas}
        userCount={userCount}
        roomCode={roomCode}
      />
      
      <div className="pt-20 px-4 pb-4 h-full">
        <div className="w-full h-full flex items-center justify-center">
          <DrawingCanvas
            width={canvasWidth}
            height={canvasHeight}
            strokeWidth={strokeWidth}
            strokeColor={strokeColor}
            onStrokeStart={handleStrokeStart}
            onStrokeUpdate={handleStrokeUpdate}
            onStrokeEnd={handleStrokeEnd}
            onCursorMove={handleCursorMove}
            remoteStrokes={remoteStrokes}
            remoteCursors={remoteCursors}
          />
        </div>
      </div>

      {/* Instructions overlay */}
      <div className="fixed bottom-4 right-4 bg-card border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm text-muted-foreground">
          Press <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Esc</kbd> to leave room
        </p>
      </div>
    </div>
  );
};