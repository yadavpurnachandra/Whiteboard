import { useState } from "react";
import { RoomJoin } from "@/components/RoomJoin";
import { Whiteboard } from "@/components/Whiteboard";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [currentRoom, setCurrentRoom] = useState<string | null>(null);
  const { toast } = useToast();

  const handleJoinRoom = async (roomCode: string) => {
    // Simulate room validation/creation
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setCurrentRoom(roomCode);
    toast({
      title: "Joined room successfully!",
      description: `You are now in room ${roomCode}`,
    });
  };

  const handleLeaveRoom = () => {
    setCurrentRoom(null);
    toast({
      title: "Left room",
      description: "You have left the whiteboard room",
    });
  };

  if (currentRoom) {
    return (
      <Whiteboard 
        roomCode={currentRoom} 
        onLeaveRoom={handleLeaveRoom}
      />
    );
  }

  return (
    <RoomJoin onJoinRoom={handleJoinRoom} />
  );
};

export default Index;
