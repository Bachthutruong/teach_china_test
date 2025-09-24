"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Gem, RotateCcw, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

type TestResultProps = {
    score: number;
    total: number;
    xpGained: number;
    coinsGained: number;
    onRestart: () => void;
    level: number;
}

// A simple confetti component
const ConfettiPiece = ({ style }: { style: React.CSSProperties }) => (
  <div
    className="absolute w-2 h-4 rounded-full"
    style={style}
  ></div>
);

export function TestResult({ score, total, xpGained, coinsGained, onRestart, level }: TestResultProps) {
  const resultImage = PlaceHolderImages.find(img => img.id === 'test-result-banner');
  const percentage = Math.round((score / total) * 100);
  const [pieces, setPieces] = useState<JSX.Element[]>([]);

   useEffect(() => {
    if (percentage < 70) return;

    const newPieces = Array.from({ length: 100 }).map((_, i) => {
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}%`,
        top: `${-20 + Math.random() * -80}px`,
        animation: `fall ${2 + Math.random() * 3}s ${Math.random() * 2}s linear forwards`,
        backgroundColor: `hsl(${Math.random() * 360}, 90%, 60%)`,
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
  }, [percentage]);


  return (
    <Card className="overflow-hidden relative">
      {percentage >= 70 && <div className="absolute inset-0 pointer-events-none">{pieces}</div>}
       <CardHeader className="p-0">
          <div className="relative h-48 w-full">
          {resultImage ? (
            <Image
              src={resultImage.imageUrl}
              alt={resultImage.description}
              data-ai-hint={resultImage.imageHint}
              fill
              className="object-cover"
            />
          ) : (
            <div className="bg-muted w-full h-full"></div>
          )}
           <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
       </CardHeader>
       <CardContent className="text-center p-6 -mt-16">
            <div className="mx-auto bg-card rounded-full w-24 h-24 flex items-center justify-center mb-4 relative ring-4 ring-background">
                <Award className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Test Complete!</CardTitle>
            <CardDescription>Level {level} - Here's how you did:</CardDescription>
            
            <div className="mt-6 text-6xl font-bold">
                {score}<span className="text-3xl text-muted-foreground">/{total}</span>
            </div>
            <p className="font-semibold text-primary text-xl">{percentage}% Correct</p>

            <div className="mt-6 flex justify-center gap-6 text-left">
                <div className="flex items-center gap-2">
                    <Star className="h-6 w-6 text-yellow-400" />
                    <div>
                        <p className="font-bold text-lg">+{xpGained}</p>
                        <p className="text-sm text-muted-foreground">XP Gained</p>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <Gem className="h-6 w-6 text-sky-500" />
                    <div>
                        <p className="font-bold text-lg">+{coinsGained}</p>
                        <p className="text-sm text-muted-foreground">Coins Earned</p>
                    </div>
                </div>
            </div>

       </CardContent>
       <CardFooter className="flex-col sm:flex-row gap-2 px-6 pb-6">
            <Button onClick={onRestart} variant="outline" className="w-full">
                <RotateCcw className="mr-2" />
                Retake Test
            </Button>
            <Button asChild className="w-full">
                <Link href="/tests">
                    Back to All Tests
                </Link>
            </Button>
       </CardFooter>
    </Card>
  )
}
