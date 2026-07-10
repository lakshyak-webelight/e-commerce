import { useEffect, useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowBigDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Button } from '@/components/ui/button';
import CategoryFilter from '../components/Products/CategoryFilter';
import PriceFilter from '../components/Products/PriceFilter';
import ReviewFilter from '../components/Products/ReviewFilter';
import MobileFilterDrawer from '../components/Products/MobileFilterDrawer';
import FilterFAB from '../components/Products/FilterFAB';
import { getProducts, getProductsByCategory } from '../api/productApi';
import type { Product } from '../Types/types';
import { useCart } from '../Hooks/CartContext';
import ProductCardSkeleton from '../components/skeleton/ProductCardSkeleton';

const LIMIT = 10;

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const skipRef = useRef(0);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [minRating, setMinRating] = useState<number | undefined>();
  const [filterOpen, setFilterOpen] = useState(false);

  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (minPrice !== undefined && p.price < minPrice) return false;
      if (maxPrice !== undefined && p.price > maxPrice) return false;
      if (minRating !== undefined && p.rating < minRating) return false;
      return true;
    });
  }, [products, minPrice, maxPrice, minRating]);

  const activeFilterCount = [
    selectedCategory,
    minPrice !== undefined ? minPrice : null,
    maxPrice !== undefined ? maxPrice : null,
    minRating !== undefined ? minRating : null,
  ].filter(Boolean).length;

  useEffect(() => {
    skipRef.current = 0;
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data = selectedCategory
          ? await getProductsByCategory(selectedCategory, LIMIT, 0)
          : await getProducts(LIMIT, 0);
        if (cancelled) return;
        setProducts(data.products);
        setHasMore(data.products.length === LIMIT);
      } catch (error) {
        if (!cancelled) console.error('Failed to fetch products:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [selectedCategory]);

  const handleSeeMore = async () => {
    if (loading) return;
    const nextSkip = skipRef.current + LIMIT;
    setLoading(true);
    try {
      const data = selectedCategory
        ? await getProductsByCategory(selectedCategory, LIMIT, nextSkip)
        : await getProducts(LIMIT, nextSkip);
      setProducts((prev) => [...prev, ...data.products]);
      setHasMore(data.products.length === LIMIT);
      skipRef.current = nextSkip;
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProps = {
    selectedCategory,
    onSelectCategory: setSelectedCategory,
    minPrice,
    maxPrice,
    onMinPriceChange: setMinPrice,
    onMaxPriceChange: setMaxPrice,
    onPriceReset: () => { setMinPrice(undefined); setMaxPrice(undefined); },
    minRating,
    onMinRatingChange: setMinRating,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-20">
      <div className="flex flex-col gap-6 md:flex-row">
        <aside className="hidden space-y-4 md:flex md:flex-col">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <PriceFilter
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinChange={setMinPrice}
            onMaxChange={setMaxPrice}
            onReset={filterProps.onPriceReset}
          />
          <ReviewFilter
            minRating={minRating}
            onMinRatingChange={setMinRating}
          />
        </aside>
        <div className="flex-1">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">
                {selectedCategory
                  ? selectedCategory.replace(/-/g, ' ')
                  : 'All Products'}
              </h1>
              {products.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  Showing {filteredProducts.length}
                  {filteredProducts.length < products.length
                    ? ` of ${products.length} products`
                    : ' products'}
                </p>
              )}
            </div>

            <FilterFAB
              activeFilterCount={activeFilterCount}
              onClick={() => setFilterOpen(true)}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading && products.length === 0
              ? Array.from({ length: LIMIT }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))
              : filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    productId={product.id}
                    image={product.images[0]}
                    title={product.title}
                    price={product.price}
                    rating={product.rating}
                    onClick={() => navigate(`/products/${product.id}`)}
                    onAddToCart={(e) => { e.stopPropagation(); addToCart(product); }}
                    onWishlist={(e) => { e.stopPropagation(); addToWishlist(product); }}
                  />
                ))}
            {loading &&
              products.length > 0 &&
              Array.from({ length: 4 }).map((_, i) => (
                <ProductCardSkeleton key={`loading-${i}`} />
              ))}
          </div>
          {!loading && products.length > 0 && filteredProducts.length === 0 && (
            <p className="py-20 text-center text-muted-foreground">
              No products match the current filters.
            </p>
          )}
          {!loading && products.length === 0 && (
            <p className="py-20 text-center text-muted-foreground">
              No products found.
            </p>
          )}

          {hasMore && products.length > 0 && (
            <div className="my-8 flex justify-center">
              <Button
                onClick={handleSeeMore}
                disabled={loading}
                className="cursor-pointer rounded-lg bg-brand px-6 py-4 text-lg font-medium text-brand-foreground hover:bg-brand/90 disabled:opacity-50"
              >
                {loading && products.length > 0 ? 'Loading...' : 'See More Products'}
                <ArrowBigDown className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <MobileFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        resultCount={filteredProducts.length}
        {...filterProps}
      />
    </div>
  );
}

export default Products;
