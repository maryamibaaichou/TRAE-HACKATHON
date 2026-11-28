import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Sparkles className="size-4 text-primary" />
          <span>Hackathon Starter</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="#features"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link
            href="#demo"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Demo
          </Link>
          <Button size="sm" nativeButton={false} render={<Link href="#demo" />}>
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  );
}
