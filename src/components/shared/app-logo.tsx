import { cn } from "@/lib/utils"

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center justify-center">
        <div className="w-3 h-6 bg-primary rounded-full" />
        <div className="w-3 h-8 bg-accent rounded-full -ml-1" />
      </div>
      <span className="font-headline text-xl font-bold text-primary">
        Mandarin Mastery
      </span>
    </div>
  )
}
