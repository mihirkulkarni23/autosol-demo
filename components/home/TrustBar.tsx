// File: components/home/TrustBar.tsx
import { Award, Shield, Star, ThumbsUp } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    text: "Est. 1929 – 97 Years of Excellence",
  },
  {
    icon: Shield,
    text: "German Engineered Quality",
  },
  {
    icon: Star,
    text: "#1 Selling Metal Polish Worldwide",
  },
  {
    icon: ThumbsUp,
    text: "100% Satisfaction Guaranteed",
  },
];

export default function TrustBar() {
  return (
    <section className="border-b border-border bg-muted/30 py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="flex items-center justify-center gap-3 text-center sm:justify-start"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-foreground">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
