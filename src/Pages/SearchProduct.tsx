import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../Hooks/CartContext";
import { searchProducts } from "../api/productApi";
import type { Product } from "../Types/types";
import ProductCardSkeleton from "../components/skeleton/ProductCardSkeleton";

function SearchProductPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [productList, setProductList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchParams] = useSearchParams();

  const search = searchParams.get("query") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await searchProducts(search);

        setProductList(response.products);
      } catch (error) {
        console.error(error);
        setError("Unable to fetch products");
      } finally {
        setLoading(false);
      }
    };

    if (search.trim()) {
      fetchProducts();
    } else {
      setProductList([]);
    }
  }, [search]);

  if (loading) {
    return (
    <section className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex justify-center">
        <div className="h-6 w-48 animate-pulse rounded bg-muted" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
  }

  if (error) {
    return (
      <section className="container mx-auto">
        <p className="text-center">{error}</p>
      </section>
    );
  }

  return (
    <section className="container mx-auto space-y-5 py-8">
      <h2 className="text-center text-xl font-semibold">
        Search results for "{search}"
      </h2>

      {productList.length === 0 ? (
        <p className="text-center">No products found</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 justify-items-center sm:grid-cols-2 lg:grid-cols-4">
          {productList.map((product) => (
            <ProductCard
              key={product.id}
              productId={product.id}
              title={product.title}
              price={product.price}
              rating={product.rating}
              image={product.images[0]}
              onClick={() => navigate(`/products/${product.id}`)}
              onAddToCart={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default SearchProductPage;