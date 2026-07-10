import { useEffect, useState } from "react";
import ProductCard from "../ProductCard";
import { getProducts } from "@/src/api/productApi";
import { Button } from "@/components/ui/button";
import { ArrowBigDown } from "lucide-react";
import type { Product } from "@/src/Types/product.type";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/src/Hooks/CartContext";


type ProductSectionProps = {
  section: string;
  title: string;
  products: Product[];
};

const LIMIT = 8;

export default function ProductSection({
  section,
  title,
  products,
}: ProductSectionProps) {
  const [productList, setProductList] = useState(products);
  const navigate = useNavigate();
  const {addToCart , addToWishlist} = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts(LIMIT, 0);
      setProductList(data.products);
    };

    fetchProducts();
  }, []);

  return (
    <section className="container mx-auto mt-20 px-4 space-y-5 sm:px-6 lg:px-8">
      <div className="flex gap-5 items-center">
        <div className="w-[5px] h-5 bg-brand rounded-full"></div>
        <div className="text-[20px] text-brand">{section}</div>
      </div>
      <h2 className="text-2xl font-bold ml-4 mb-5 ">{title}</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {productList.map((product) => (
          <ProductCard
            key={product.id}
            productId={product.id}
            title={product.title}
            price={product.price}
            rating={product.rating}
            image={product.images[0]}
            onClick={() => {
              navigate(`/products/${product.id}`);
            }}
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
        <div className="flex items-center justify-center">
      <Button className="rounded-lg bg-brand px- py-2 text-brand-foreground hover:bg-brand/90 disabled:opacity-50 cursor-pointer text-lg font-medium"
      onClick={() =>{
        navigate("/products");
      }}>
        View All Products
        <ArrowBigDown className="w-5 h-5 ml-2"/>
      </Button>
        </div>
    </section>
  );
}