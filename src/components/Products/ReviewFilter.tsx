import { Button } from "@/components/ui/button";
import { RotateCcw, Star } from "lucide-react";

type ReviewFilterProps = {
  minRating: number | undefined;
  onMinRatingChange: (value: number | undefined) => void;
};

const RATINGS = [4, 3, 2, 1];

export default function ReviewFilter({
  minRating,
  onMinRatingChange,
}: ReviewFilterProps) {
  return (
    <aside className="w-full rounded-xl border bg-background p-5 shadow-sm md:w-64">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Reviews</h2>
          <p className="text-xs text-muted-foreground">
            Filter by minimum rating
          </p>
        </div>

        {minRating !== undefined && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => onMinRatingChange(undefined)}
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <Button
          variant={minRating === undefined ? "default" : "outline"}
          className="w-full justify-start rounded-lg"
          onClick={() => onMinRatingChange(undefined)}
        >
          All Ratings
        </Button>

        {RATINGS.map((rating) => (
          <Button
            key={rating}
            variant={minRating === rating ? "default" : "outline"}
            className="flex w-full items-center justify-between rounded-lg"
            onClick={() => onMinRatingChange(rating)}
          >
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              {rating} & Up
            </span>

            <span className="text-xs text-muted-foreground">
              {rating === 4
                ? "Excellent"
                : rating === 3
                ? "Good"
                : rating === 2
                ? "Average"
                : "Any"}
            </span>
          </Button>
        ))}
      </div>
    </aside>
  );
}