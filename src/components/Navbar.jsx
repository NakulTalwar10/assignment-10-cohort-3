import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useCart } from "../context/CartContext";
import { useFavourite } from "../context/FavouriteContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleCart, totalItems } = useCart();
  const { toggleFav, totalFavItems } = useFavourite();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("sessionUser");
    navigate("/");
  };

  const initial = sessionUser?.name?.charAt(0)?.toUpperCase() || "?";
  const displayName = sessionUser?.name || "User";

  const isActive = (path) =>
    location.pathname === path
      ? "text-[#c8f400]"
      : "text-white/60 hover:text-white";

  const handleNavClick = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <div
        className={`px-4 sm:px-8 md:px-12 lg:px-16 py-3 sm:py-4 flex justify-between items-center bg-black fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-white/8" : "border-b border-transparent"
        }`}
      >
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 cursor-pointer shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#c8f400] rounded-xl flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="black"
              stroke="black"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
            </svg>
          </div>
          <span className="font-heading font-bold text-lg sm:text-xl">
            Sky<span className="text-[#c8f400]">Mart</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:block">
          <ul className="flex items-center gap-4">
            <li>
              <button
                onClick={() => navigate("/home")}
                className={`cursor-pointer transition-colors font-body text-sm ${isActive("/home")}`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("/shop")}
                className={`cursor-pointer transition-colors font-body text-sm ${isActive("/shop")}`}
              >
                Shop
              </button>
            </li>
            <li>
              <button
                onClick={() => navigate("/about")}
                className={`cursor-pointer transition-colors font-body text-sm ${isActive("/about")}`}
              >
                About
              </button>
            </li>
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
              <div className="w-6 h-6 bg-[#c8f400] rounded-lg flex items-center justify-center text-black text-xs font-bold">
                {initial}
              </div>
              <span className="text-sm text-white/70 font-body max-w-25 truncate">
                {displayName}
              </span>
            </div>
            <button
              onClick={toggleFav}
              className="relative p-2 sm:p-2.5 bg-white/8 hover:bg-white/12 border border-white/10 rounded-xl transition-all cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-heart w-4 h-4 sm:w-[18px] sm:h-[18px]"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              {totalFavItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalFavItems > 99 ? "99+" : totalFavItems}
                </span>
              )}
            </button>
            <button
              onClick={toggleCart}
              className="relative p-2 sm:p-2.5 bg-white/8 hover:bg-white/12 border border-white/10 rounded-xl transition-all cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-shopping-cart w-4 h-4 sm:w-[18px] sm:h-[18px]"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 bg-[#c8f400] text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
            <button
              title="Logout"
              onClick={handleLogout}
              className="p-2 sm:p-2.5 bg-white/8 hover:bg-red-500/20 hover:border-red-500/30 border border-white/10 rounded-xl transition-all text-white/60 hover:text-red-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-log-out w-3.5 h-3.5 sm:w-4 sm:h-4"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" x2="9" y1="12" y2="12"></line>
              </svg>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 sm:p-2.5 bg-white/8 border border-white/10 rounded-xl cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-menu w-4 h-4 sm:w-[18px] sm:h-[18px]"
              >
                <line x1="4" x2="20" y1="12" y2="12"></line>
                <line x1="4" x2="20" y1="6" y2="6"></line>
                <line x1="4" x2="20" y1="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#111] border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <span className="font-heading font-bold text-lg">
            Sky<span className="text-[#c8f400]">Mart</span>
          </span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 bg-white/8 hover:bg-white/12 border border-white/10 rounded-xl transition-all text-white/60 hover:text-white cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-6">
          <ul className="space-y-4">
            <li>
              <button
                onClick={() => handleNavClick("/home")}
                className={`w-full text-left font-body text-base transition-colors py-2 ${isActive("/home")}`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("/shop")}
                className={`w-full text-left font-body text-base transition-colors py-2 ${isActive("/shop")}`}
              >
                Shop
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("/about")}
                className={`w-full text-left font-body text-base transition-colors py-2 ${isActive("/about")}`}
              >
                About
              </button>
            </li>
          </ul>
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl">
              <div className="w-8 h-8 bg-[#c8f400] rounded-lg flex items-center justify-center text-black text-sm font-bold">
                {initial}
              </div>
              <span className="text-sm text-white/70 font-body truncate">
                {displayName}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;