// File: components/home/HeroSection.tsx
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
      <Image
        src="https://picsum.photos/seed/autosol-hero/1920/700"
        alt="Autosol Metal Polish - German engineering since 1929"
        fill
        className="object-cover brightness-[0.85] contrast-[0.9]"
        priority
        quality={90}
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative container mx-auto flex h-full items-center px-4">
        <div className="max-w-2xl text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
            Since 1929
          </p>
          <h1 className="font-serif text-5xl font-bold leading-tight lg:text-7xl mb-6 drop-shadow-md">
            97 Years of German Engineering Excellence
          </h1>
          <p className="mb-8 text-xl text-gray-100 drop-shadow-sm lg:text-2xl">
            Trusted worldwide. The #1 metal polish paste.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg" asChild>
              <Link href="/category/all-products">Shop Now</Link>
            </Button>
            <Button
              size="lg"
              className="border-2 border-white bg-white/20 text-white shadow-md backdrop-blur-sm hover:bg-white/30 hover:text-white"
              asChild
            >
              <Link href="/about">Our Story</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
