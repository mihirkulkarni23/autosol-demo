// File: app/category/chrome-aluminum/page.tsx
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbNav from "@/components/category/BreadcrumbNav";
import FilterSidebar from "@/components/category/FilterSidebar";
import SortDropdown from "@/components/category/SortDropdown";
import ProductCard from "@/components/category/ProductCard";
import { products } from "@/lib/mockData";

const categoryProducts = products.filter(
  (p) => p.category === "Chrome Polish" || p.category === "Aluminum Polish"
);

export default function ChromeAluminumCategoryPage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto max-w-6xl px-4 py-8">
        <BreadcrumbNav
          items={[
            { label: "Home", href: "/" },
            { label: "Chrome & Aluminum", href: "/category/chrome-aluminum" },
          ]}
        />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <FilterSidebar />
          <div className="min-w-0 flex-1">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="font-serif text-3xl font-bold">
                  Chrome & Aluminum
                </h1>
                <p className="text-muted-foreground">
                  {categoryProducts.length} Products
                </p>
              </div>
              <SortDropdown />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
