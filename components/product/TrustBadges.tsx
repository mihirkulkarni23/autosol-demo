// File: components/product/TrustBadges.tsx
import { Award, Shield, Star } from "lucide-react";

const badges = [
  {
    icon: Award,
    text: "97 Years of Excellence - Since 1929",
  },
  {
    icon: Shield,
    text: "German Engineered Quality",
  },
  {
    icon: Star,
    text: "#1 Metal Polish Worldwide",
  },
];

interface TrustBadgesProps {
  className?: string;
}

export default function TrustBadges({ className }: TrustBadgesProps) {
  return (
    <section
      className={`grid grid-cols-1 gap-4 rounded-lg border border-border bg-muted/30 p-6 sm:grid-cols-3 ${className ?? ""}`}
    >
      {badges.map(({ icon: Icon, text }) => (
        <div key={text} className="flex items-center gap-3 text-center sm:text-left">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <span className="text-sm font-medium">{text}</span>
        </div>
      ))}
    </section>
  );
}
