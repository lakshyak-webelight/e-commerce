import { useEffect, useState } from "react";
import { ShoppingCart, Menu, X, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../Hooks/CartContext";
import SearchBar from "./SearchBar";
import { Button } from "@/components/ui/button";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 py-4 transition-all duration-300">
      <div
        className={`mx-auto bg-background/90 backdrop-blur-md shadow-lg transition-all duration-500 ${
          scrolled
            ? "max-w-6xl rounded-2xl border border-border"
            : "max-w-full rounded-xl"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-5 md:px-8 lg:px-12">
          <Link
            to="/"
            className="cursor-pointer text-2xl font-extrabold tracking-wide md:text-3xl"
          >
            Product<span className="text-brand">X</span>
          </Link>

          <nav className="hidden lg:block">
            <ul className="flex items-center gap-10 font-medium text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="group relative transition-colors duration-300 hover:text-brand"
                  >
                    {item.name}

                    <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <SearchBar />
            <Link
              to="/wishlist"
              className="group relative rounded-full p-3 transition hover:bg-brand hover:text-brand-foreground"
            >
              <Heart size={22} />
            </Link>

            <Link
              to="/cart"
              className="group relative rounded-full p-3 transition hover:bg-brand hover:text-brand-foreground"
            >
              <ShoppingCart size={22} />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
                {totalItems}
              </span>
            </Link>

            <Button
              className="rounded-lg p-2 hover:bg-accent lg:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>

         <div
          className={`absolute left-0 top-full w-full overflow-hidden rounded-b-xl bg-background shadow-xl transition-all duration-300 lg:hidden ${
            open
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="space-y-2 border-t p-5">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium transition hover:bg-brand/10 hover:text-brand"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
