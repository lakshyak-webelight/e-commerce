import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProductsByCategory } from "../api/productApi";
import { useCart } from "../Hooks/CartContext";
import type { Product } from "../Types/product.type";
import { Loader2 } from "lucide-react";

function Categories() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    setLoading(true);
    setError(null);

    getProductsByCategory(slug)
      .then((data) => {
        const list: Product[] = Array.isArray(data)
          ? data
          : data.products ?? [];
        setProducts(list);
      })
      .catch(() => setError("Failed to load products."))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div className="container mx-auto py-8 pt-28">
      <div className="mb-6">
        <p className="text-sm text-muted-foreground capitalize">
          Category
        </p>
        <h1 className="text-3xl font-bold capitalize">
          {slug?.replace(/-/g, " ")}
        </h1>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}

      {error && (
        <p className="text-center text-destructive py-10">{error}</p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="text-center text-muted-foreground py-10">
          No products found in this category.
        </p>
      )}

      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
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
              onWishlist={(e) => {
                e.stopPropagation();
                addToWishlist(product);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Categories;