import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { getCategories } from '@/src/api/productApi';
import type { Category } from '@/src/Types/types';
import { ListX } from 'lucide-react';

type CategoryFilterProps = {
  selectedCategory: string | null;
  onSelectCategory: (slug: string | null) => void;
};

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <aside className="w-full md:w-64 h-[390px] rounded-xl border bg-background p-4 shadow-sm flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Categories</h2>
        {selectedCategory && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onSelectCategory(null)}
          >
            <ListX className="h-4 w-4" />
          </Button>
        )}
      </div>

      <ScrollArea className="h-[330px]">
        <div className="space-y-1 pr-2">
          <Button
            variant={!selectedCategory ? 'default' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onSelectCategory(null)}
          >
            All Products
          </Button>

          {categories.map((category) => (
            <Button
              key={category.slug}
              variant={selectedCategory === category.slug ? 'default' : 'ghost'}
              className="w-full justify-start capitalize"
              onClick={() => onSelectCategory(category.slug)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
