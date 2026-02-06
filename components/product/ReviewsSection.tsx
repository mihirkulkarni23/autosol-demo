// File: components/product/ReviewsSection.tsx
import { getReviewsForProduct } from "@/lib/mockData";
import StarRating from "@/components/shared/StarRating";
import { Button } from "@/components/ui/button";

interface ReviewsSectionProps {
  productId: string;
  rating: number;
  reviewCount: number;
  className?: string;
}

const ratingBreakdown = [
  { stars: 5, percent: 85, count: 201 },
  { stars: 4, percent: 10, count: 24 },
  { stars: 3, percent: 3, count: 7 },
  { stars: 2, percent: 1, count: 3 },
  { stars: 1, percent: 1, count: 2 },
];

export default function ReviewsSection({
  productId,
  rating,
  reviewCount,
  className,
}: ReviewsSectionProps) {
  const reviews = getReviewsForProduct(productId);

  return (
    <section id="reviews" className={className}>
      <h2 className="mb-6 font-serif text-2xl font-bold">Customer Reviews</h2>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="mb-4 flex items-baseline gap-2">
              <span className="text-4xl font-bold">{rating.toFixed(1)}</span>
              <span className="text-muted-foreground">out of 5</span>
            </div>
            <p className="mb-6 text-sm text-muted-foreground">
              {reviewCount} reviews
            </p>
            <div className="space-y-2">
              {ratingBreakdown.map(({ stars, percent, count }) => (
                <div key={stars} className="flex items-center gap-3 text-sm">
                  <span className="w-16">{stars} stars</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full bg-accent"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="w-12 text-muted-foreground">{percent}%</span>
                </div>
              ))}
            </div>
            <Button className="mt-6 w-full">Write a Review</Button>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              Most Recent
            </Button>
            <Button variant="ghost" size="sm">
              Highest Rated
            </Button>
            <Button variant="ghost" size="sm">
              Most Helpful
            </Button>
          </div>

          <ul className="space-y-6">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="border-b border-border pb-6 last:border-0"
              >
                <div className="mb-2 flex items-center gap-2">
                  <StarRating rating={review.rating} size="sm" />
                  {review.verified && (
                    <span className="text-xs text-muted-foreground">
                      Verified purchase
                    </span>
                  )}
                </div>
                <h3 className="font-semibold">{review.title}</h3>
                <p className="mt-1 text-muted-foreground">{review.comment}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {review.author} · {review.date}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {review.helpful} people found this helpful
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
