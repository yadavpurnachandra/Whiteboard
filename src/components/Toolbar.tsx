import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2, Users, Circle } from "lucide-react";

interface ToolbarProps {
  strokeWidth: number;
  onStrokeWidthChange: (width: number) => void;
  currentColor: string;
  onColorChange: (color: string) => void;
  onClearCanvas: () => void;
  userCount: number;
  roomCode: string;
}

const colors = [
  { name: "Black", value: "#2d3748", key: "black" },
  { name: "Red", value: "#e53e3e", key: "red" },
  { name: "Blue", value: "#3182ce", key: "blue" },
  { name: "Green", value: "#38a169", key: "green" },
];

export const Toolbar = ({
  strokeWidth,
  onStrokeWidthChange,
  currentColor,
  onColorChange,
  onClearCanvas,
  userCount,
  roomCode,
}: ToolbarProps) => {
  return (
    <Card className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 toolbar-shadow">
      <div className="flex items-center gap-4 px-4 py-3">
        {/* Room Info */}
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{userCount}</span>
          </div>
          <Separator orientation="vertical" className="h-4" />
          <div className="font-mono text-primary font-medium">
            {roomCode}
          </div>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Color Palette */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Color:</span>
          <div className="flex gap-1">
            {colors.map((color) => (
              <Button
                key={color.key}
                variant="ghost"
                size="sm"
                onClick={() => onColorChange(color.value)}
                className={`w-8 h-8 p-0 rounded-full border-2 transition-all ${
                  currentColor === color.value
                    ? "border-primary ring-2 ring-primary/20 scale-110"
                    : "border-border hover:border-muted-foreground"
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              >
                <span className="sr-only">{color.name}</span>
              </Button>
            ))}
          </div>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Stroke Width */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">Size:</span>
          <div className="flex items-center gap-2">
            <Circle 
              className="w-2 h-2 fill-current text-muted-foreground" 
            />
            <Slider
              value={[strokeWidth]}
              onValueChange={(value) => onStrokeWidthChange(value[0])}
              max={20}
              min={1}
              step={1}
              className="w-20"
            />
            <Circle 
              className="w-4 h-4 fill-current text-muted-foreground" 
            />
          </div>
          <div className="w-8 text-center text-sm font-mono text-muted-foreground">
            {strokeWidth}
          </div>
        </div>

        <Separator orientation="vertical" className="h-6" />

        {/* Clear Canvas */}
        <Button
          onClick={onClearCanvas}
          variant="outline"
          size="sm"
          className="text-destructive hover:text-destructive hover:bg-destructive/10"
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>
    </Card>
  );
};