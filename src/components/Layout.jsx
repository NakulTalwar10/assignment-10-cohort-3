import { useNavigate } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartComponent from "./CartComponent";
import FavouriteComponent from "./FavouriteComponent";
import { CartProvider } from "../context/CartContext";
import { FavouriteProvider } from "../context/FavouriteContext";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));

  if (!sessionUser) {
    navigate("/");
    return null;
  }

  return (
    <CartProvider>
      <FavouriteProvider>
        <div className="min-h-screen bg-black text-white flex flex-col w-full">
          <Navbar />
          <div className="flex-1 pt-[72px] sm:pt-[88px]">{children}</div>
          <Footer />
        </div>
        <CartComponent />
        <FavouriteComponent />
      </FavouriteProvider>
    </CartProvider>
  );
};

export default Layout;
