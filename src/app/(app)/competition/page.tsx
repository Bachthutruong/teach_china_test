import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gem, Trophy, Award } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockUser } from "@/lib/mock-data";

const leaderboardData = [
  { rank: 1, name: "Sofia Chen", xp: 12500, avatar: "https://picsum.photos/seed/leader1/40/40" },
  { rank: 2, name: "Kenji Tanaka", xp: 11800, avatar: "https://picsum.photos/seed/leader2/40/40" },
  { rank: 3, name: "Elena Petrova", xp: 11250, avatar: "https://picsum.photos/seed/leader3/40/40" },
  { rank: 4, name: mockUser.name, xp: mockUser.xp, avatar: PlaceHolderImages.find(img => img.id === 'user-avatar')?.imageUrl, isCurrentUser: true },
  { rank: 5, name: "David Miller", xp: 9800, avatar: "https://picsum.photos/seed/leader4/40/40" },
];


export default function CompetitionPage() {
  const bannerImage = PlaceHolderImages.find(img => img.id === 'competition-banner');
  const competitionCost = 100;

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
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
              A new competition is just around the corner. Join the leaderboard, compete for glory, and win exclusive prizes.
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

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Award className="text-primary" />
              Leaderboard
            </CardTitle>
            <CardDescription>Top performers in the last event.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="text-right">XP</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboardData.sort((a,b) => b.xp - a.xp).map((player, index) => (
                  <TableRow key={player.name} className={player.isCurrentUser ? 'bg-accent/50' : ''}>
                    <TableCell className="font-bold">{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={player.avatar} alt={player.name} />
                          <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{player.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">{player.xp}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
