import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowBigDown } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Button } from "@/components/ui/button";
import { getProducts } from "../api/productApi";
import type { Product } from "../Types/product.type";
import { useCart } from "../Hooks/CartContext";
import ProductCardSkeleton from "../components/skeleton/ProductCardSkeleton";

const LIMIT = 10;

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  const navigate = useNavigate();
  const { addToCart , addToWishlist} = useCart();

  const fetchProducts = async (currentSkip: number) => {
    try {
      setLoading(true);

      const data = await getProducts(LIMIT, currentSkip);

      if (currentSkip === 0) {
        setProducts(data.products);
      } else {
        setProducts((prev) => [...prev, ...data.products]);
      }

      setHasMore(data.products.length === LIMIT);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(0);
  }, []);

  const handleSeeMore = async () => {
    if (loading) return;

    const nextSkip = skip + LIMIT;
    await fetchProducts(nextSkip);
    setSkip(nextSkip);
  };

  return (
    <div className="grid place-items-center">
      <div className="container">
        <div className="grid grid-cols-1 gap-6 p-6 pt-20 mx-auto sm:grid-cols-2 lg:grid-cols-4">
          {loading && products.length === 0
            ? Array.from({ length: LIMIT }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            : products.map((product) => (
                <ProductCard
                  key={product.id}
                  productId={product.id}
                  image={product.images[0]}
                  title={product.title}
                  price={product.price}
                  rating={product.rating}
                  onClick={() => navigate(`/products/${product.id}`)}
                  onAddToCart={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  onWishlist={(e) => {
                    e.stopPropagation();
                    addToWishlist(product);
                  }}
                />
              ))}
          {loading &&
            products.length > 0 &&
            Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={`loading-${index}`} />
            ))}
        </div>

        {hasMore && (
          <div className="my-8 flex justify-center">
            <Button
              onClick={handleSeeMore}
              disabled={loading}
              className="cursor-pointer rounded-lg bg-brand px-6 py-4 text-lg font-medium text-brand-foreground hover:bg-brand/90 disabled:opacity-50"
            >
              {loading && products.length > 0
                ? "Loading..."
                : "See More Products"}
              <ArrowBigDown className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
