import { useCart } from "../context/CartContext";

import { useState } from "react";

const CartComponent = () => {
  const { cartOpen, closeCart, cartItems, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrderSuccess(true);
  };

  const handleCloseCart = () => {
    setOrderSuccess(false);
    closeCart();
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          cartOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={handleCloseCart}
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[400px] bg-[#111] border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/10">
          <h2 className="font-heading font-bold text-lg sm:text-xl text-white">
            Shopping Cart ({totalItems})
          </h2>
          <button
            onClick={handleCloseCart}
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
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              {orderSuccess ? (
                <>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8f400]/10 border border-[#c8f400]/30 rounded-2xl flex items-center justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c8f400"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <p className="text-[#c8f400] font-heading font-bold text-base sm:text-lg">
                    Order Placed Successfully!
                  </p>
                  <p className="text-white/40 font-body text-xs mt-1">
                    Thank you for your purchase
                  </p>
                </>
              ) : (
                <>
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
                      <circle cx="8" cy="21" r="1" />
                      <circle cx="19" cy="21" r="1" />
                      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                    </svg>
                  </div>
                  <p className="text-white/40 font-body text-sm">
                    Your cart is empty
                  </p>
                  <p className="text-white/20 font-body text-xs mt-1">
                    Add some products to get started
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {cartItems.map((item) => (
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
                      ₹ {(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/60 hover:text-white text-xs cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-white text-xs font-body w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/60 hover:text-white text-xs cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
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

        {cartItems.length > 0 && (
          <div className="border-t border-white/10 px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/60 font-body text-sm">Total</span>
              <span className="text-[#c8f400] font-heading font-bold text-base sm:text-lg">
                ₹ {totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-[#c8f400] hover:bg-[#e2ff66] text-black font-heading font-bold py-3 rounded-2xl transition-all cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartComponent;