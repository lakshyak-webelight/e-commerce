import { Button } from "@/components/ui/button";
import { ShoppingCartIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import StarRating from "../components/StarRating";
import { getProductDetails, getRelatedProducts } from "../api/productApi";
import { useCart } from "../Hooks/CartContext";
import Reviews from "../components/ProductDetail/Review";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { Product } from "../Types/types";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const getProductDetail = async () => {
      try {
        const res = await getProductDetails(Number(id));
        setProduct(res);
        const relatedRes = await getRelatedProducts(res.category);

        setRelatedProducts(
          relatedRes.products.filter((item: Product) => item.id !== res.id),
        );
      } catch (error) {
        console.log(error);
      }
    };

    getProductDetail();
  }, [id]);

  return (
    <div className="px-4 sm:px-6 lg:px-10">

      <div className="flex items-center  gap-5 text-sm">
        <Breadcrumb className="md:pt-5 md:pl-15">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbLink>
                <Link to="/products">Products</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            <BreadcrumbSeparator />

            <BreadcrumbItem>
              <BreadcrumbPage>{product?.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <div className="flex justify-center items-center">
          <img
            className="w-full max-w-xs sm:max-w-sm lg:max-w-md object-contain"
            src={product?.images?.[0]}
            alt={product?.title}
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl sm:text-3xl font-bold">{product?.title}</h1>

          <p className="mt-3 text-muted-foreground max-w-lg text-sm sm:text-base">
            {product?.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <p className="text-xl sm:text-2xl font-semibold">
              ${product?.price}
            </p>

            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                product?.availabilityStatus === "In Stock"
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {product?.availabilityStatus}
            </span>
          </div>

          <div className="mt-5">
            <StarRating rating={product?.rating || 0} />
          </div>

          <Button
            className="mt-5 w-fit p-5 hover:bg-brand hover:text-brand-foreground"
            onClick={() => product && addToCart(product)}
          >
            Add to cart
            <ShoppingCartIcon className="size-5 ml-2" />
          </Button>
        </div>
      </div>

      <div className="mt-12 w-[80vw] mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold mb-5">Product Reviews</h2>
        <Reviews reviews={product?.reviews ?? []} />
      </div>

      <div className="grid place-items-center w-full">
        <div className="container mt-12">
          <h2 className="text-xl sm:text-2xl font-bold mb-5">
            Related Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 ">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                productId={item.id}
                image={item.images[0]}
                title={item.title}
                price={item.price}
                rating={item.rating}
                onClick={() => navigate(`/products/${item.id}`)}
                onAddToCart={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                }}
                onWishlist={(e) => {
                  e.stopPropagation();
                  addToWishlist(item);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
