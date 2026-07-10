import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../Hooks/CartContext";
import { toast } from "sonner";

function Wishlist() {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart();

  return (
    <div className="min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" className="mb-5 px-0">
          <Link to="/products" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>

        <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold">My Wishlist</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_350px]">
          <div className="space-y-4">
            {wishlistItems.length === 0 ? (
              <div className="flex min-h-[60vh] items-center justify-center">
                <Card className="w-full max-w-md border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                      <Heart className="h-10 w-10 text-destructive" />
                    </div>

                    <h2 className="text-2xl font-bold">
                      Your wishlist is empty
                    </h2>

                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                      Save the products you love by tapping the heart icon.
                      They'll appear here so you can find them easily later.
                    </p>

                    <Button className="mt-6">
                      <Link to="/products">Continue Shopping</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ) : (
              wishlistItems.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex justify-center sm:block">
                      {item.images[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="h-24 w-24 rounded-lg object-contain bg-muted p-2"
                        />
                      ) : (
                        <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center">
                          <ShoppingBag />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <h3 className="font-semibold truncate">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <p className="font-bold min-w-20 text-right">
                        ${item.price.toFixed(2)}
                      </p>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-success hover:text-success cursor-pointer "
                        onClick={() => {addToCart(item); removeFromWishlist(item.id); toast.success("Added to cart")}}
                      >
                        <ShoppingCart className="h-5 w-5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive cursor-pointer "
                        onClick={() => {removeFromWishlist(item.id); toast.success("Removed from wishlist")}}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                      
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Wishlist;
