"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ProficiencyResultProps = {
  level: string;
  onRestart: () => void;
};

// A simple confetti component
const ConfettiPiece = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute w-2 h-4 rounded-full"
    style={style}
  ></div>
);

export function ProficiencyResult({ level, onRestart }: ProficiencyResultProps) {
  const [pieces, setPieces] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const newPieces = Array.from({ length: 50 }).map((_, i) => {
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}%`,
        top: `${-20 + Math.random() * -80}px`,
        animation: `fall ${2 + Math.random() * 3}s ${Math.random() * 2}s linear forwards`,
        backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
        transform: `rotate(${Math.random() * 360}deg)`,
      };
      return <ConfettiPiece key={i} style={style} />;
    });

    const css = `
      @keyframes fall {
        to {
          top: 120%;
        }
      }
    `;
    const styleSheet = document.createElement("style");
    styleSheet.innerText = css;
    document.head.appendChild(styleSheet);
    
    setPieces(newPieces);

    return () => {
        document.head.removeChild(styleSheet);
    }
  }, [level]);

  return (
    <Card className="text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">{pieces}</div>
      <CardHeader>
        <div className="mx-auto bg-primary/10 text-primary rounded-full w-20 h-20 flex items-center justify-center mb-4">
          <Award className="w-12 h-12" />
        </div>
        <CardTitle className="font-headline text-3xl">Test Complete!</CardTitle>
        <CardDescription>Congratulations, we've assessed your proficiency level.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-muted-foreground">Your suggested level is</p>
          <p className="text-6xl font-bold text-primary tracking-tight">{level}</p>
        </div>
        <p>
          Your learning path and challenges will now be adjusted to match your <span className="font-semibold">{level}</span> level.
        </p>
        <Button size="lg" onClick={onRestart}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Retake Test
        </Button>
      </CardContent>
    </Card>
  );
}
