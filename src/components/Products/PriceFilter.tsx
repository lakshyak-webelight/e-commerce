import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

type PriceFilterProps = {
  minPrice: number | undefined;
  maxPrice: number | undefined;
  onMinChange: (value: number | undefined) => void;
  onMaxChange: (value: number | undefined) => void;
  onReset: () => void;
};

export default function PriceFilter({
  minPrice,
  maxPrice,
  onMinChange,
  onMaxChange,
  onReset,
}: PriceFilterProps) {
  const isActive = minPrice !== undefined || maxPrice !== undefined;

  return (
    <div className="w-full rounded-xl border bg-background p-4 shadow-sm md:w-64">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Price Range</h3>
        {isActive && (
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onReset} title="Reset price">
            <RotateCcw className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Input
          type="number"
          placeholder="Min"
          min={0}
          value={minPrice ?? ""}
          onChange={(e) =>
            onMinChange(e.target.value ? Number(e.target.value) : undefined)
          }
        />
        <span className="text-muted-foreground">—</span>
        <Input
          type="number"
          placeholder="Max"
          min={0}
          value={maxPrice ?? ""}
          onChange={(e) =>
            onMaxChange(e.target.value ? Number(e.target.value) : undefined)
          }
        />
      </div>
    </div>
  );
}
