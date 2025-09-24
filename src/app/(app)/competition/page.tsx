import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gem, Trophy } from "lucide-react";

export default function CompetitionPage() {
  const bannerImage = PlaceHolderImages.find(img => img.id === 'competition-banner');
  const competitionCost = 100;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Language Competition</h1>
        <p className="text-muted-foreground">
          Ready to test your skills against other learners?
        </p>
      </div>

      <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
          {bannerImage ? (
            <Image
              src={bannerImage.imageUrl}
              alt={bannerImage.description}
              data-ai-hint={bannerImage.imageHint}
              fill
              className="object-cover"
            />
          ) : (
            <div className="bg-muted w-full h-full"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        </div>
        <CardContent className="p-6 text-center">
            <Trophy className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
          <h2 className="text-2xl font-headline font-semibold">Weekly Showdown</h2>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            A new competition is just around the corner. Check back soon to join the leaderboard, compete for glory, and win exclusive prizes.
          </p>
           <div className="flex items-center justify-center gap-2 text-xl font-bold my-6">
            <Gem className="h-5 w-5 text-sky-500" />
            <span>Entry Fee: {competitionCost} Coins</span>
          </div>
          <Button size="lg" disabled className="mt-2">
            Competition Starts Soon
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
