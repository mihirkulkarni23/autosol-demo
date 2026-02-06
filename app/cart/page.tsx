// File: app/cart/page.tsx
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-serif text-4xl font-bold">Your Cart</h1>
        <p className="mt-4 text-muted-foreground">
          Your cart is empty. This is a visual mockup.
        </p>
        <Button className="mt-8" asChild>
          <Link href="/category/all-products">Continue Shopping</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
