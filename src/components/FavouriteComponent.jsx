import { useFavourite } from "../context/FavouriteContext";
import { useCart } from "../context/CartContext";

const FavouriteComponent = () => {
  const { favOpen, closeFav, favItems, removeFromFav, totalFavItems } = useFavourite();
  const { addToCart, openCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    removeFromFav(product.id);
    openCart();
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          favOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeFav}
      />

      <div
        className={`fixed top-0 left-0 z-50 h-full w-full sm:w-[400px] bg-[#111] border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          favOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/10">
          <h2 className="font-heading font-bold text-lg sm:text-xl text-white">
            Favourites ({totalFavItems})
          </h2>
          <button
            onClick={closeFav}
            className="p-2 bg-white/8 hover:bg-white/12 border border-white/10 rounded-xl transition-all text-white/60 hover:text-white cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 px-4 sm:px-6 py-6 sm:py-8 overflow-y-auto">
          {favItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white/30"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <p className="text-white/40 font-body text-sm">
                No favourites yet
              </p>
              <p className="text-white/20 font-body text-xs mt-1">
                Save your favourite products here
              </p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {favItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-white/5 border border-white/10 rounded-2xl p-3"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/10 flex items-center justify-center shrink-0 p-2">
                    <img
                      src={item.images?.[0] || item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-body font-semibold truncate">
                      {item.title}
                    </p>
                    <p className="text-[#c8f400] font-heading font-bold text-xs sm:text-sm mt-0.5">
                      ₹ {item.price}
                    </p>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="mt-2 text-xs font-body text-white/50 hover:text-[#c8f400] transition-colors flex items-center gap-1"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                      Add to Cart
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromFav(item.id)}
                    className="self-start shrink-0 p-1.5 hover:bg-red-500/20 rounded-lg transition-colors text-white/30 hover:text-red-400 cursor-pointer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default FavouriteComponent;