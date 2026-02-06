// File: components/home/TestimonialsSection.tsx
import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/shared/StarRating";

const testimonials = [
  {
    quote:
      "Best metal polish I've ever used. Removed years of oxidation from my motorcycle chrome in minutes. The shine is incredible!",
    author: "John M.",
    product: "Metal Polish 75ml",
    rating: 5,
  },
  {
    quote:
      "Used this on my antique brass lamp that was completely tarnished. It looked brand new after just one application. Amazing!",
    author: "Sarah K.",
    product: "Metal Polish 75ml",
    rating: 5,
  },
  {
    quote:
      "German engineering at its best. My exhaust tips have never looked better. Easy to use and the results speak for themselves.",
    author: "David L.",
    product: "Chrome Polish 400ml",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="mb-10 text-center font-serif text-3xl font-bold lg:text-4xl">
          What Our Customers Say
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Card key={i} className="flex flex-col">
              <CardContent className="flex flex-1 flex-col p-6">
                <StarRating rating={t.rating} size="md" className="mb-4" />
                <p className="mb-4 flex-1 text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold">{t.author}</p>
                  <p className="text-sm text-muted-foreground">
                    Purchased: {t.product}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
