import { type MouseEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../Hooks/CartContext';

type ProductCardProps = {
  title: string;
  price: number;
  rating: number;
  image: string;
  productId: number;
  onClick?: () => void;
  onAddToCart?: (e: MouseEvent<HTMLButtonElement>) => void;
  onWishlist?: (e: MouseEvent<HTMLButtonElement>) => void;
};

export default function ProductCard({
  title,
  price,
  rating,
  image,
  productId,
  onClick,
  onAddToCart,
  onWishlist,
}: ProductCardProps) {
  const { wishlistItems, removeFromWishlist } = useCart();
  const isWishlisted = wishlistItems.some((item) => item.id === productId);

  return (
    <Card
      className="group mx-auto w-full max-w-sm bg-gray-50 overflow-hidden cursor-pointer flex h-full flex-col"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <div className="p-5">
          <div className="justify-center items-center p-2">
            <img
              src={image}
              alt={title}
              className="aspect-video w-full object-contain transition-transform duration-300 group-hover:scale-120"
            />
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 rounded-full bg-background/80 shadow-md backdrop-blur-sm hover:bg-background cursor-grab "
          onClick={(e) => {
            e.stopPropagation();
            if (isWishlisted) {
              removeFromWishlist(productId);
            } else {
              onWishlist?.(e);
            }
          }}
        >
          <Heart
            className={`h-5 w-5 transition-colors ${
              isWishlisted
                ? 'fill-destructive text-destructive'
                : 'text-muted-foreground'
            }`}
          />
        </Button>

        {/* <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 rounded-full bg-background shadow-md backdrop-blur-sm hover:bg-brand cursor-grabbing "
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.(e);
          }}
        >
          <ShoppingCart />
        </Button> */}
      </div>

      <CardContent className="flex-1 space-y-3 p-4">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">${price.toFixed(2)}</span>

          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span>{rating}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="border-0 p-4 pt-0">
        <Button
          className="w-full gap-2 border-brand bg-background text-brand hover:bg-background cursor-pointer outline "
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.(e);
          }}
        >
          <ShoppingCart className="h-4 w-4 " />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
