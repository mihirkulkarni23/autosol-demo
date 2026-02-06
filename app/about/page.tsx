// File: app/about/page.tsx
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-4xl font-bold">Our Story</h1>
        <p className="mt-2 text-muted-foreground">Since 1929</p>
        <div className="prose prose-lg mt-8 text-foreground">
          <p>
            For nearly a century, Autosol has been the trusted name in metal care.
            Born in Germany, our formulas combine precision engineering with
            time-tested ingredients to deliver the world&apos;s #1 metal polish.
          </p>
          <p>
            From classic car enthusiasts to professional restorers, generations
            have relied on Autosol for chrome, aluminum, brass, and more. Our
            commitment to quality has never wavered.
          </p>
        </div>
        <Button className="mt-8" asChild>
          <Link href="/category/all-products">Shop Products</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
