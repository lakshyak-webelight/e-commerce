import { SlidersHorizontal } from 'lucide-react';

type FilterFABProps = {
  activeFilterCount: number;
  onClick: () => void;
};

export default function FilterFAB({ activeFilterCount, onClick }: FilterFABProps) {
  return (
    <button
      id="filter-fab-btn"
      aria-label={`Open filters${activeFilterCount > 0 ? `, ${activeFilterCount} active` : ''}`}
      onClick={onClick}
      className="relative flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium shadow-md transition-all duration-200 hover:bg-accent active:scale-95 md:hidden"
    >
      <SlidersHorizontal className="h-4 w-4" />
      <span>Filters</span>
      {activeFilterCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-brand-foreground shadow"
        >
          {activeFilterCount}
        </span>
      )}
    </button>
  );
}
