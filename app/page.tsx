// File: app/page.tsx
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import ProductGrid from "@/components/home/ProductGrid";
import HeritageSection from "@/components/home/HeritageSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import EmailCaptureSection from "@/components/home/EmailCaptureSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <ProductGrid />
        <HeritageSection />
        <TestimonialsSection />
        <EmailCaptureSection />
      </main>
      <Footer />
    </div>
  );
}
