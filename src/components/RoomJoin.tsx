import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ArrowRight } from "lucide-react";

interface RoomJoinProps {
  onJoinRoom: (roomCode: string) => void;
}

export const RoomJoin = ({ onJoinRoom }: RoomJoinProps) => {
  const [roomCode, setRoomCode] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  const handleJoin = async () => {
    if (!roomCode.trim()) return;
    
    setIsJoining(true);
    try {
      await onJoinRoom(roomCode.trim().toUpperCase());
    } finally {
      setIsJoining(false);
    }
  };

  const generateRoomCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(code);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleJoin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <Users className="w-8 h-8 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold">Join Whiteboard</CardTitle>
            <CardDescription className="text-base mt-2">
              Enter a room code to collaborate with others in real-time
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label htmlFor="roomCode" className="text-sm font-medium text-foreground">
              Room Code
            </label>
            <Input
              id="roomCode"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              onKeyPress={handleKeyPress}
              placeholder="Enter room code"
              className="text-lg text-center tracking-wider font-mono h-12"
              maxLength={8}
            />
          </div>
          
          <div className="space-y-3">
            <Button
              onClick={handleJoin}
              disabled={!roomCode.trim() || isJoining}
              className="w-full h-12 text-base"
              size="lg"
            >
              {isJoining ? (
                "Joining..."
              ) : (
                <>
                  Join Room
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            
            <Button
              onClick={generateRoomCode}
              variant="outline"
              className="w-full h-12"
              size="lg"
            >
              Create New Room
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};