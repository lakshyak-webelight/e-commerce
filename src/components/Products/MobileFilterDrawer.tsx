import { useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import ReviewFilter from './ReviewFilter';

// ─── Props ────────────────────────────────────────────────────────────────────

export type MobileFilterDrawerProps = {
  open: boolean;
  onClose: () => void;

  // Category
  selectedCategory: string | null;
  onSelectCategory: (slug: string | null) => void;

  // Price
  minPrice: number | undefined;
  maxPrice: number | undefined;
  onMinPriceChange: (v: number | undefined) => void;
  onMaxPriceChange: (v: number | undefined) => void;
  onPriceReset: () => void;

  // Rating
  minRating: number | undefined;
  onMinRatingChange: (v: number | undefined) => void;

  // Result count to show in CTA
  resultCount: number;
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function MobileFilterDrawer({
  open,
  onClose,
  selectedCategory,
  onSelectCategory,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  onPriceReset,
  minRating,
  onMinRatingChange,
  resultCount,
}: MobileFilterDrawerProps) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const activeFilterCount = [
    selectedCategory,
    minPrice !== undefined ? minPrice : null,
    maxPrice !== undefined ? maxPrice : null,
    minRating !== undefined ? minRating : null,
  ].filter(Boolean).length;

  return (
    <>
      <div
        id="mobile-filter-backdrop"
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <div
        id="mobile-filter-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Product filters"
        className={`fixed bottom-0 left-0 right-0 z-50 flex max-h-[88vh] flex-col rounded-t-2xl border-t border-border bg-background shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex shrink-0 justify-center pb-2 pt-3">
          <div className="h-1 w-10 rounded-full bg-muted-foreground/25" />
        </div>
        <div className="flex shrink-0 items-center justify-between border-b border-border px-5 pb-4">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5 text-brand" />
            <h2 className="text-lg font-semibold">Filters</h2>
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-brand-foreground">
                {activeFilterCount} active
              </span>
            )}
          </div>

          <button
            id="close-filter-drawer-btn"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="space-y-4">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelectCategory={onSelectCategory}
            />
            <PriceFilter
              minPrice={minPrice}
              maxPrice={maxPrice}
              onMinChange={onMinPriceChange}
              onMaxChange={onMaxPriceChange}
              onReset={onPriceReset}
            />
            <ReviewFilter
              minRating={minRating}
              onMinRatingChange={onMinRatingChange}
            />
          </div>
        </div>

        <div className="shrink-0 border-t border-border bg-background p-4">
          <Button
            id="apply-filters-btn"
            className="w-full bg-brand text-brand-foreground hover:bg-brand/90"
            onClick={onClose}
          >
            Show {resultCount} Result{resultCount !== 1 ? 's' : ''}
          </Button>
        </div>
      </div>
    </>
  );
}
