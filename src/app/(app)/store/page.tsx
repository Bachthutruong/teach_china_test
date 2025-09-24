import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gem, Zap } from "lucide-react";
import { mockUser } from "@/lib/mock-data";

const storeItems = [
  {
    id: "coins1",
    title: "Pile of Coins",
    description: "Get a small boost to your coin balance.",
    price: "$0.99",
    reward: "500 Coins",
    icon: Gem,
    imageId: "store-item-1",
    primary: false,
  },
  {
    id: "coins2",
    title: "Chest of Coins",
    description: "A great value pack for active learners.",
    price: "$4.99",
    reward: "3,000 Coins",
    icon: Gem,
    imageId: "store-item-1",
    primary: true,
  },
    {
    id: "coins3",
    title: "Vault of Coins",
    description: "The best deal! Never run out of coins.",
    price: "$9.99",
    reward: "7,500 Coins",
    icon: Gem,
    imageId: "store-item-1",
    primary: false,
  },
  {
    id: "xp1",
    title: "XP Boost",
    description: "Double your XP gains for the next hour.",
    price: "$1.99",
    reward: "1-Hour XP Boost",
    icon: Zap,
    imageId: "store-item-2",
    primary: false,
  },
];

export default function StorePage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-headline font-bold">Store</h1>
            <p className="text-muted-foreground">
            Purchase coins and items to accelerate your learning journey.
            </p>
        </div>
        <div className="flex items-center gap-2 p-2 rounded-lg bg-card border">
            <Gem className="h-6 w-6 text-sky-500"/>
            <div className="text-right">
                <div className="font-bold text-lg leading-none">{mockUser.coins}</div>
                <div className="text-xs text-muted-foreground">Your Coins</div>
            </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {storeItems.map((item) => {
          const itemImage = PlaceHolderImages.find(img => img.id === item.imageId);
          return (
            <Card key={item.id} className={`flex flex-col ${item.primary ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                  {itemImage ? (
                    <Image
                      src={itemImage.imageUrl}
                      alt={item.title}
                      data-ai-hint={itemImage.imageHint}
                      fill
                      className="object-cover rounded-t-lg"
                    />
                  ) : <div className="bg-muted w-full h-full rounded-t-lg"></div>}
                </div>
              </CardHeader>
              <div className="flex flex-col flex-grow p-6">
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className="w-5 h-5 text-primary" />
                    <CardTitle className="font-headline">{item.title}</CardTitle>
                  </div>
                  <CardDescription>{item.description}</CardDescription>
                  <p className="text-2xl font-bold text-accent mt-4">{item.reward}</p>
                </div>
                <Button className="w-full mt-4" variant={item.primary ? 'default' : 'outline'}>
                  Purchase for {item.price}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
