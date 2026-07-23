import { useCart } from "../context/CartContext";

const ProductView = ({ topRated, newArrival }) => {
  const { addToCart, openCart } = useCart();

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    openCart();
  };

  return (
    <div className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      <div>
        <div className=" border border-white/20 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading font-bold text-lg flex items-center gap-2 text-ink">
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
                className="lucide lucide-star text-amber-400 fill-amber-400"
              >
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
              </svg>{" "}
              Top Rated
            </h2>
            <a
              className="text-[#c8f400] text-xs hover:text-[#edff66] flex items-center gap-1"
              href="/shop?sort=rating"
            >
              See all{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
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
          </div>
          <div className="space-y-2">
            {topRated.length > 0 &&
              topRated.map((prod, idx) => (
                <a
                  className="group flex items-center gap-3 p-3 bg-white/3 hover:bg-white/6 border border-white/6 hover:border-[#eefcb2] rounded-2xl transition-all duration-200"
                  key={idx}
                  href={`/shop/${prod.id}`}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 p-1.5">
                    <img
                      src={prod.images[0]}
                      alt="Professional Camera Lens"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-xs font-body clamp-1">
                      {prod.title}
                    </p>
                    <p className="text-volt font-heading font-bold text-sm mt-0.5">
                      ₹ {prod.price}
                    </p>
                  </div>
                  <button onClick={(e) => handleQuickAdd(e, prod)} className="shrink-0 w-7 h-7  bg-[#c8f400] hover:bg-[#def189] text-black rounded-lg flex items-center justify-center transition-all cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-shopping-bag"
                    >
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                      <path d="M3 6h18"></path>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </button>
                </a>
              ))}
          </div>
        </div>
      </div>

      <div>
        <div className=" border border-white/20 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading font-bold text-lg flex items-center gap-2 text-ink">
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
                className="lucide lucide-clock text-cyan-400 fill-cyan-400"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>{" "}
              New Arrivals
            </h2>
            <a
              className="text-[#c8f400] text-xs hover:text-[#edff66] flex items-center gap-1"
              href="/shop?sort=newest"
            >
              See all{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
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
          </div>
          <div className="space-y-2">
            {newArrival.length > 0 &&
              newArrival.map((prod, idx) => (
                <a
                  className="group flex items-center gap-3 p-3 bg-white/3 hover:bg-white/6 border border-white/6 hover:border-[#eefcb2] rounded-2xl transition-all duration-200"
                  key={idx}
                  href={`/shop/${prod.id}`}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 p-1.5">
                    <img
                      src={prod.images[0]}
                      alt={prod.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-xs font-body clamp-1">
                      {prod.title}
                    </p>
                    <p className="text-volt font-heading font-bold text-sm mt-0.5">
                      ₹ {prod.price}
                    </p>
                  </div>
                  <button onClick={(e) => handleQuickAdd(e, prod)} className="shrink-0 w-7 h-7  bg-[#c8f400] hover:bg-[#def189] text-black rounded-lg flex items-center justify-center transition-all cursor-pointer">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      className="lucide lucide-shopping-bag"
                    >
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                      <path d="M3 6h18"></path>
                      <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                  </button>
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductView;