import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BookOpen, Target, BrainCircuit } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: BookOpen,
    title: 'Personalized Vocabulary',
    description: 'Learn words tailored to your interests and level up your skills with AI-powered suggestions.',
  },
  {
    icon: Target,
    title: 'Adaptive Testing',
    description: 'Our tests adjust to your performance, ensuring you are always challenged but never overwhelmed.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Proficiency Test',
    description: 'Gauge your exact language level with our cutting-edge proficiency assessment, from A1 to C2.',
  },
  {
    icon: CheckCircle,
    title: 'Track Your Progress',
    description: 'Earn experience points and coins, watch your level soar, and track your learning journey.',
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-headline font-bold text-primary">Mandarin Mastery</h1>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Sign Up</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative py-20 md:py-32 bg-card overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 -skew-y-3 transform-gpu"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center md:text-left">
                <h2 className="text-4xl md:text-6xl font-headline font-extrabold text-primary tracking-tighter">
                  Unlock the World of Chinese
                </h2>
                <p className="mt-4 text-lg max-w-2xl mx-auto md:mx-0 text-foreground/80">
                  Join Mandarin Mastery to transform your learning experience. Personalized lessons, AI-driven tests, and a rewarding journey from beginner to fluent.
                </p>
                <div className="mt-8 flex justify-center md:justify-start gap-4">
                  <Button size="lg" asChild>
                    <Link href="/register">Start for Free</Link>
                  </Button>
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative h-64 md:h-96">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover rounded-2xl shadow-2xl transform-gpu transition-transform hover:scale-105 duration-500"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-headline font-bold">Why Mandarin Mastery?</h3>
              <p className="mt-2 text-foreground/70 max-w-2xl mx-auto">
                We combine modern design with powerful technology to create the ultimate language learning app.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center hover:shadow-primary/20 hover:shadow-lg transition-shadow duration-300 transform-gpu hover:-translate-y-1">
                  <CardHeader>
                    <div className="mx-auto bg-accent/10 text-accent rounded-full w-16 h-16 flex items-center justify-center">
                      <feature.icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="font-headline pt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-foreground/60">
          <p>&copy; {new Date().getFullYear()} Mandarin Mastery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
