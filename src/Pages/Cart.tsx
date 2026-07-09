import { Link } from "react-router-dom";
import { Trash2, ShoppingCart, ArrowLeft, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import QuantityControl from "../components/Cart/QuantityControl";
import { useCart } from "../Hooks/CartContext";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <Card className="w-full max-w-md text-center">
          <CardContent className="py-10 flex flex-col items-center gap-4">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />

            <h2 className="text-2xl font-bold">Your cart is empty</h2>

            <p className="text-muted-foreground">
              Looks like you haven't added anything yet.
            </p>

            <Button>
              <Link to="/products" className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                Browse Products
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRemove = (id: number) => {
    removeFromCart(id);
    toast.success("Item removed from cart");
  };

  const handleClear = () => {
    clearCart();
    toast.success("Cart cleared");
  };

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
            <h1 className="text-2xl sm:text-3xl font-bold">My Cart</h1>

            <Badge>{totalItems}</Badge>
          </div>

          <Button
            variant="destructive"
            onClick={handleClear}
            className="w-full sm:w-auto"
          >
            Clear All
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_350px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex justify-center sm:block">
                    {item.images[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="h-24 w-24 rounded-lg object-contain bg-white p-2"
                      />
                    ) : (
                      <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center">
                        <ShoppingBag />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <h3 className="font-semibold truncate">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <QuantityControl
                      quantity={item.quantity}
                      onIncrease={() => increaseQuantity(item.id)}
                      onDecrease={() => decreaseQuantity(item.id)}
                    />

                    <p className="font-bold min-w-20 text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => handleRemove(item.id)}
                    >
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="h-fit lg:sticky lg:top-6">
            <CardContent className="p-5 sm:p-6 space-y-5">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Items ({totalItems})
                </span>

                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>

                <span className="text-green-500">Free</span>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={() => toast.info("Checkout coming soon")}
              >
                Proceed to Checkout
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
