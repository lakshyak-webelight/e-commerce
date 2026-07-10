import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import Categories from "./Pages/Categories";
import NotFound from "./Pages/NotFound";
import SearchProductPage from "./Pages/SearchProduct";
import Wishlist from "./Pages/Wishlist";
import About from "./Pages/About";
import Contact from "./Pages/Contact";


function App() {  
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/category/:slug" element={<Categories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<SearchProductPage />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App;