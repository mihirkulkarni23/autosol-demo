// File: app/product/[id]/page.tsx
import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbNav from "@/components/category/BreadcrumbNav";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import TrustBadges from "@/components/product/TrustBadges";
import ProductTabs from "@/components/product/ProductTabs";
import ReviewsSection from "@/components/product/ReviewsSection";
import RelatedProducts from "@/components/product/RelatedProducts";
import { getProductById } from "@/lib/mockData";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main className="container mx-auto max-w-6xl px-4 py-8">
        <BreadcrumbNav
          items={[
            { label: "Home", href: "/" },
            { label: "All Products", href: "/category/all-products" },
            { label: product.name, href: `#` },
          ]}
        />

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <ProductGallery
            images={product.images}
            productName={product.name}
          />
          <ProductInfo product={product} />
        </div>

        <TrustBadges className="mt-12" />
        <ProductTabs product={product} className="mt-12" />
        <ReviewsSection
          productId={product.id}
          rating={product.rating}
          reviewCount={product.reviewCount}
          className="mt-16"
        />
        <RelatedProducts currentProductId={product.id} className="mt-16 mb-16" />
      </main>
      <Footer />
    </div>
  );
}
