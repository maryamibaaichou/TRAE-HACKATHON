import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { AiDemo } from "@/components/site/ai-demo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Zap, Shield, Layers } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    desc: "Next.js 16 + Turbopack for instant dev feedback and fast production builds.",
  },
  {
    icon: Layers,
    title: "shadcn/ui Components",
    desc: "A complete set of accessible, customizable UI components ready to compose.",
  },
  {
    icon: Sparkles,
    title: "AI-Ready API",
    desc: "A pre-wired /api/generate route with a mock fallback — plug in any LLM.",
  },
  {
    icon: Shield,
    title: "Type-Safe",
    desc: "TypeScript everywhere with strict config and ESLint preconfigured.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="container py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              TRAE AI Coding Hackathon Starter
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Ship your{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                AI app
              </span>{" "}
              in one afternoon.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              A production-ready Next.js starter with Tailwind, shadcn/ui, and a
              drop-in AI API route. Focus on your idea — the boilerplate is done.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="#demo" />}
              >
                Try the Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={
                  <a
                    href="https://ui.shadcn.com"
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                Docs
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container py-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card key={f.title}>
                <CardContent className="p-6">
                  <f.icon className="size-8 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Demo */}
        <section className="container py-16">
          <div className="mx-auto max-w-2xl">
            <AiDemo />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
