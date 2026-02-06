// File: components/home/HeritageSection.tsx
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeritageSection() {
  return (
    <section className="bg-muted/30 py-16 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="https://picsum.photos/seed/autosol-heritage/800/600"
              alt="Autosol heritage - German engineering since 1929"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Our Story
            </p>
            <h2 className="mb-6 font-serif text-4xl font-bold lg:text-5xl">
              Since 1929
            </h2>
            <p className="mb-4 text-muted-foreground">
              For nearly a century, Autosol has been the trusted name in metal care.
              Born in Germany, our formulas combine precision engineering with
              time-tested ingredients to deliver the world&apos;s #1 metal polish.
            </p>
            <p className="mb-4 text-muted-foreground">
              From classic car enthusiasts to professional restorers, generations
              have relied on Autosol for chrome, aluminum, brass, and more. Our
              commitment to quality has never wavered—every tube carries the same
              promise of excellence that defined us in 1929.
            </p>
            <Button variant="outline" size="lg" asChild>
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
