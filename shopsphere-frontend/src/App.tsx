import { Routes, Route } from "react-router-dom";
import AuthPage from "./components/AuthPage";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import Cart from "./pages/Cart";
import Digital from "./pages/Digital";
import Clothes from "./pages/Clothes";
import Jewellery from "./pages/Jewellery";
import Shoes from "./pages/Shoes";
import Beauty from "./pages/Beauty";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/CheckOut";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/authpage" element={<AuthPage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/digital" element={<Digital />} />
      <Route path="/clothes" element={<Clothes />} />
      <Route path="/jewellery" element={<Jewellery />} />
      <Route path="/shoes" element={<Shoes />} />
      <Route path="/beauty" element={<Beauty />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/product/:category/:id" element={<ProductDetails />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}

export default App;
