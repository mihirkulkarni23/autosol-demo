// File: app/contact/page.tsx
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-serif text-4xl font-bold">Contact Us</h1>
        <p className="mt-4 text-muted-foreground">
          Get in touch with the Autosol team. We&apos;re here to help with product
          questions, orders, and support.
        </p>
        <div className="mt-8 rounded-lg border border-border bg-card p-6">
          <p className="text-muted-foreground">
            Contact form and details would go here. This is a visual mockup.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
