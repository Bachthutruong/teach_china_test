"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function DailyCheckin() {
  const [checkedIn, setCheckedIn] = useState(false);
  const { toast } = useToast();

  const handleCheckIn = () => {
    // In a real app, you'd call a server action here.
    setCheckedIn(true);
    toast({
      title: "Checked In!",
      description: "You've earned +10 XP and +5 Coins for your daily check-in.",
    });
  };

  return (
    <Card className="bg-accent/50 border-accent">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Daily Check-in</CardTitle>
        <CalendarCheck className="h-4 w-4 text-accent-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">
          {checkedIn ? "Collected!" : "Claim Your Reward"}
        </div>
        <Button 
          className="mt-2 w-full"
          disabled={checkedIn}
          onClick={handleCheckIn}
          variant={checkedIn ? 'secondary' : 'default'}
        >
          {checkedIn ? "Come back tomorrow" : "Check In Now"}
        </Button>
      </CardContent>
    </Card>
  );
}
