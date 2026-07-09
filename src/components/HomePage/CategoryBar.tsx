import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { getCategories } from "@/src/api/productApi";

 export type Category = {
  slug: string;
  name: string;
  url: string;
};

type CategoryBarProps = {
  categories: Category[];
  selectedCategory?: string;
  onSelect?: (category: Category) => void;
};

export default function CategoryBar({
  selectedCategory,
  onSelect,
}: CategoryBarProps) {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(()=>{
        getCategories().then((res)=>{
            setCategories(res);
        })
    },[])

  return (
    <aside className="w-full md:w-64 rounded-xl border bg-background shadow-sm">
      <div className="border-b p-4">
        <h2 className="text-lg font-semibold">
          Categories
        </h2>
      </div>

      <ScrollArea className="h-[470px]">
        <div className="space-y-2 p-3">
          {categories.map((category) => (
            <Button
              key={category.slug}
              variant={
                selectedCategory === category.slug
                  ? "default"
                  : "ghost"
              }
              className="w-full justify-start"
              onClick={() => onSelect?.(category)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}


