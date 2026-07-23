import axios from "axios";
import ProductCategories from "../components/ProductCategories";
import ProductView from "../components/ProductView";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const Home = () => {
  const { totalItems, totalPrice } = useCart();
  const [categories, setCategories] = useState([]);

  const [topRated, setTopRated] = useState([]);
  const [newArrival, setNewArrival] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");

        const products = await res.data.products;

        const filerProducts = products.filter((p) => {
          return p.rating > 4.5;
        });

        setTopRated(filerProducts.slice(0, 6));
      } catch (error) {
        console.log(error);
      }
    };

    const fetchNewArrival = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");

        const products = await res.data.products;

        const sortedProducts = [...products].sort((a, b) => {
          return new Date(b.meta.createdAt) - new Date(a.meta.createdAt);
        });

        setNewArrival(sortedProducts.slice(0, 6));
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
    fetchNewArrival();
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products/category-list",
        );

        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-4 sm:py-6 lg:py-8">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#111111] border border-white/8 p-6 sm:p-8 lg:p-12 mb-8 sm:mb-10">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
          <div className="w-full lg:w-auto">
            <p className="text-[#89b005] text-xs sm:text-sm font-body tracking-widest uppercase mb-2 sm:mb-3">
              Good evening 👋
            </p>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-3 sm:mb-4">
              Welcome back,
              <br />
              <span className="text-[#c8f400]">Nakul!</span>
            </h1>
            <p className="text-white font-body max-w-md text-sm sm:text-base">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>
            <div className="flex gap-3 mt-4 sm:mt-6 flex-wrap">
              <a
                className="bg-[#c8f400] hover:bg-[#e2ff66] px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl text-black font-medium flex items-center gap-2 text-sm sm:text-base"
                href="/products"
              >
                Shop Now{" "}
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
                  className="lucide lucide-arrow-right"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </a>
              <a
                className="bg-[#111111] border-[0.2px] border-[#343434] hover:border-[#555353] rounded-2xl px-5 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 text-sm sm:text-base"
                href="/products"
              >
                View All Products
              </a>
            </div>
          </div>
          <div className="shrink-0 flex flex-row lg:flex-col gap-3 w-full sm:w-auto">
            <div className="bg-[#c8f400]/10 border border-[#c8f400]/20 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-center flex-1 lg:flex-none">
              <p className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#c8f400]">20+</p>
              <p className="text-white text-[10px] sm:text-xs font-body mt-1">
                Products Available
              </p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-center flex-1 lg:flex-none">
              <p className="font-heading font-bold text-xl sm:text-2xl text-white">Free</p>
              <p className="text-white/40 text-[10px] sm:text-xs font-body mt-1">
                Delivery on ₹999+
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
        <div className="bg-[#111] border border-white/8 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 bg-volt/10 text-volt">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-package w-5 h-5 sm:w-[22px] sm:h-[22px]"
            >
              <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path>
              <path d="M12 22V12"></path>
              <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"></path>
              <path d="m7.5 4.27 9 5.15"></path>
            </svg>
          </div>
          <div>
            <p className="font-heading font-bold text-xl sm:text-2xl text-white">{totalItems}</p>
            <p className="text-white/50 text-xs sm:text-sm font-body">Cart Items</p>
            <p className="text-white/25 text-[10px] sm:text-xs font-body mt-0.5">In your bag</p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 bg-blue-500/10 text-blue-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-trending-up w-5 h-5 sm:w-[22px] sm:h-[22px]"
            >
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
              <polyline points="16 7 22 7 22 13"></polyline>
            </svg>
          </div>
          <div>
            <p className="font-heading font-bold text-xl sm:text-2xl text-white">₹ {totalPrice.toFixed(2)}</p>
            <p className="text-white/50 text-xs sm:text-sm font-body">Cart Value</p>
            <p className="text-white/25 text-[10px] sm:text-xs font-body mt-0.5">
              Ready to checkout
            </p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 bg-amber-500/10 text-amber-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-star w-5 h-5 sm:w-[22px] sm:h-[22px]"
            >
              <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
            </svg>
          </div>
          <div>
            <p className="font-heading font-bold text-xl sm:text-2xl text-white">
              {topRated.length}
            </p>
            <p className="text-white/50 text-xs sm:text-sm font-body">Top Products</p>
            <p className="text-white/25 text-[10px] sm:text-xs font-body mt-0.5">Highly rated</p>
          </div>
        </div>
        <div className="bg-[#111] border border-white/8 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-start gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 bg-purple-500/10 text-purple-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-tag w-5 h-5 sm:w-[22px] sm:h-[22px]"
            >
              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path>
              <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle>
            </svg>
          </div>
          <div>
            <p className="font-heading font-bold text-xl sm:text-2xl text-white">
              {categories.length}
            </p>
            <p className="text-white/50 text-xs sm:text-sm font-body">Categories</p>
            <p className="text-white/25 text-[10px] sm:text-xs font-body mt-0.5">To explore</p>
          </div>
        </div>
      </div>

      <ProductCategories categories={categories} />

      <ProductView topRated={topRated} newArrival={newArrival} />

      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-[#111] border border-white/8 rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-zap text-[#c8f400] w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
            </svg>
            <div>
              <p className="font-body font-semibold text-white/80 text-xs sm:text-sm">
                Fast Delivery
              </p>
              <p className="text-white/30 text-[10px] sm:text-xs">Same-day on select items</p>
            </div>
          </div>
          <div className="bg-[#111] border border-white/8 rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-shield text-blue-400 w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
            </svg>
            <div>
              <p className="font-body font-semibold text-white/80 text-xs sm:text-sm">
                Secure Payments
              </p>
              <p className="text-white/30 text-[10px] sm:text-xs">100% encrypted checkout</p>
            </div>
          </div>
          <div className="bg-[#111] border border-white/8 rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-tag text-green-400 w-5 h-5 sm:w-6 sm:h-6"
            >
              <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path>
              <circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle>
            </svg>
            <div>
              <p className="font-body font-semibold text-white/80 text-xs sm:text-sm">
                Best Prices
              </p>
              <p className="text-white/30 text-[10px] sm:text-xs">Price-match guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;