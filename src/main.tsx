import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.tsx";
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./Hooks/CartContext.tsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
          <Header />
          <Toaster position="bottom-right" richColors closeButton />
          <App />
          <Footer />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
