import axios from "axios";
import  { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ category }) => {
  const [products, setProducts] = useState([]);
  const { addToCart, openCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/category/${category}`,
        );

        setProducts(response.data.products);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, [category]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill={i < fullStars ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${i < fullStars ? "text-amber-400 fill-amber-400" : "text-white/20"}`}
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
        </svg>
      );
    }
    return stars;
  };

  return (
    <div>
      <section>
        {products.length === 0 ? (
          <p className="text-white/50 text-center py-10">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {products.slice(0, 5).map((product, index) => (
              <a
                key={product.id}
                className="product-card flex flex-col group animate-fade-up border border-white/8 hover:border-white/20 transition-colors duration-200 rounded-2xl overflow-hidden"
                href={`/shop/${product.id}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-4 sm:p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-2 sm:top-3 left-2 sm:left-3 badge bg-black/60 text-white/80 backdrop-blur-sm capitalize text-[10px]">
                    {product.category}
                  </span>
                </div>
                <div className="p-3 sm:p-4 flex flex-col flex-1 gap-1.5 sm:gap-2">
                  <p className="text-white/30 text-[10px] uppercase tracking-widest font-body capitalize">
                    {product.category}
                  </p>
                  <h3 className="font-body font-medium text-white/85 text-xs sm:text-sm leading-snug clamp-2 flex-1">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-white/30 text-[10px]">({product.reviews?.length || 0})</span>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2 sm:pt-3 border-t border-white/6">
                    <span className="font-heading font-bold text-[#c8f400] text-base sm:text-lg">
                      ₹{product.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addToCart(product);
                        openCart();
                      }}
                      className="flex items-center gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold font-body
                            transition-all duration-200 text-black active:scale-95
                            bg-[#c8f400] text-ink hover:bg-[#e2ff66]"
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
                        className="lucide lucide-shopping-cart "
                      >
                        <circle cx="8" cy="21" r="1"></circle>
                        <circle cx="19" cy="21" r="1"></circle>
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                      </svg>
                      Add
                    </button>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductCard;