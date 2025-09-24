import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Gem, Zap } from "lucide-react";

const storeItems = [
  {
    id: "coins1",
    title: "Pile of Coins",
    description: "Get a small boost to your coin balance.",
    price: "$0.99",
    reward: "500 Coins",
    icon: Gem,
    imageId: "store-item-1",
  },
  {
    id: "coins2",
    title: "Chest of Coins",
    description: "A great value pack for active learners.",
    price: "$4.99",
    reward: "3,000 Coins",
    icon: Gem,
    imageId: "store-item-1",
  },
  {
    id: "xp1",
    title: "XP Boost",
    description: "Double your XP gains for the next hour.",
    price: "$1.99",
    reward: "1-Hour XP Boost",
    icon: Zap,
    imageId: "store-item-2",
  },
];

export default function StorePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Store</h1>
        <p className="text-muted-foreground">
          Purchase coins and items to accelerate your learning journey.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {storeItems.map((item) => {
          const itemImage = PlaceHolderImages.find(img => img.id === item.imageId);
          return (
            <Card key={item.id} className="flex flex-col">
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
                  <p className="text-xl font-bold text-accent mt-4">{item.reward}</p>
                </div>
                <Button className="w-full mt-4">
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
