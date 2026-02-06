// File: components/layout/AnnouncementBar.tsx
import { Truck } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex flex-wrap items-center justify-center gap-4 px-4 py-2 text-sm font-medium">
        <span className="flex items-center gap-2">
          <Truck className="h-4 w-4" />
          Free Shipping Over $75
        </span>
        <span className="hidden sm:inline">|</span>
        <span>German Quality Since 1929</span>
      </div>
    </div>
  );
}
