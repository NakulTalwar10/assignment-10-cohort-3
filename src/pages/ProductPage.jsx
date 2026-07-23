import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useFavourite } from "../context/FavouriteContext";
import ProductCard from "../components/ProductCard";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart, openCart } = useCart();
  const { isFavourite, toggleFavItem } = useFavourite();

  const [categoryProducts, setCategoryProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
        setSelectedImage(0);
      } catch (error) {
        console.log("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product?.category) {
      const fetchCategoryProducts = async () => {
        try {
          const res = await axios.get(
            `https://dummyjson.com/products/category/${product.category}`
          );
          setCategoryProducts(res.data.products);
        } catch (error) {
          console.log("Failed to fetch category products:", error);
        }
      };
      fetchCategoryProducts();
    }
  }, [product?.category]);

  const currentIndex = categoryProducts.findIndex((p) => p.id === product?.id);
  const prevProduct =
    currentIndex > 0
      ? categoryProducts[currentIndex - 1]
      : categoryProducts[categoryProducts.length - 1];
  const nextProduct =
    currentIndex < categoryProducts.length - 1
      ? categoryProducts[currentIndex + 1]
      : categoryProducts[0];

  if (loading) {
    return (
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 lg:py-12 flex items-center justify-center h-96">
        <div className="w-8 h-8 border-2 border-[#c8f400] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 lg:py-12 text-center">
        <h2 className="font-heading font-bold text-xl sm:text-2xl text-white/60">
          Product not found
        </h2>
        <button
          onClick={() => navigate("/shop")}
          className="mt-4 text-[#c8f400] hover:text-[#e2ff66] font-body text-sm"
        >
          &larr; Back to shop
        </button>
      </div>
    );
  }

  const discountPercentage = product.discountPercentage || 0;
  const originalPrice = (
    product.price /
    (1 - discountPercentage / 100)
  ).toFixed(2);

  const handleAddToCart = () => {
    addToCart(product);
    openCart();
  };

  return (
    <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 lg:py-12">
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/30 font-body mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-2">
        <a
          className="hover:text-white flex items-center gap-1.5 transition-colors"
          href="/shop"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-arrow-left"
          >
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>{" "}
          Products
        </a>
        <span>/</span>
        <span className="capitalize text-white/50">{product.category}</span>
        <span>/</span>
        <span className="text-white/70 clamp-1 max-w-32 sm:max-w-50">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
        <div>
          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 mb-4 flex items-center justify-center h-80 sm:h-100 lg:h-135">
            <img
              src={product.images?.[selectedImage] || product.thumbnail}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-white/5 border rounded-xl flex items-center justify-center p-1.5 sm:p-2 transition-all cursor-pointer ${
                    idx === selectedImage
                      ? "border-[#c8f400]"
                      : "border-white/10 hover:border-white/30"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-[#c8f400] text-xs font-body uppercase tracking-wider mb-2">
            {product.category}
          </p>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill={i < Math.round(product.rating) ? "#c8f400" : "none"}
                  stroke={i < Math.round(product.rating) ? "#c8f400" : "white"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={i < Math.round(product.rating) ? "" : "opacity-30"}
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              ))}
            </div>
            <span className="text-white/40 text-xs font-body">
              {product.rating}
            </span>

            <span className="text-white/30 text-xs sm:text-sm">
              ({product.reviews.length} reviews)
            </span>
          </div>

          <div className="flex items-baseline gap-3 mb-6 flex-wrap">
            <span className="font-heading font-bold text-2xl sm:text-3xl text-[#c8f400]">
              ₹ {product.price}
            </span>
            {discountPercentage > 0 && (
              <>
                <span className="font-body text-base sm:text-lg text-white/30 line-through">
                  ₹ {originalPrice}
                </span>
                <span className="bg-green-500/20 text-green-400 text-xs font-body px-2 py-0.5 rounded-full">
                  {Math.round(discountPercentage)}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-white/50 font-body text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex gap-4 sm:gap-6 mb-8">
            <div>
              <p className="text-white/30 text-xs font-body">Brand</p>
              <p className="text-white/70 font-body text-sm mt-0.5">
                {product.brand || "Generic"}
              </p>
            </div>
            <div>
              <p className="text-white/30 text-xs font-body">Stock</p>
              <p
                className={`font-body text-sm mt-0.5 ${
                  product.stock > 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} available`
                  : "Out of stock"}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center gap-4 sm:gap-5">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="w-full bg-[#c8f400] hover:bg-[#e2ff66] disabled:bg-white/10 disabled:text-white/30 text-black font-heading font-bold py-3 sm:py-4 rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed text-sm sm:text-base"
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
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Add to Cart
            </button>

            <button
              onClick={() => toggleFavItem(product)}
              className={`p-3 sm:p-3.5 border rounded-2xl transition-all cursor-pointer ${
                isFavourite(product.id)
                  ? "border-red-500/30 text-red-400 bg-red-500/10"
                  : "border-white/10 text-white/30 hover:text-red-400 hover:border-red-500/30"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={isFavourite(product.id) ? "currentColor" : "none"}
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-heart"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-8 sm:mt-10">
            <div className="bg-white/3 border border-white/8 rounded-xl sm:rounded-2xl p-2 sm:p-3 text-center">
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
                className="lucide lucide-truck text-[#c8f400] mx-auto mb-1"
              >
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
                <path d="M15 18H9"></path>
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path>
                <circle cx="17" cy="18" r="2"></circle>
                <circle cx="7" cy="18" r="2"></circle>
              </svg>
              <p className="text-white/60 text-[10px] sm:text-[11px] font-body font-semibold">
                Free Delivery
              </p>
              <p className="text-white/25 text-[9px] sm:text-[10px] font-body">On orders $50+</p>
            </div>
            <div className="bg-white/3 border border-white/8 rounded-xl sm:rounded-2xl p-2 sm:p-3 text-center">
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
                className="lucide lucide-shield text-[#c8f400] mx-auto mb-1"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
              </svg>
              <p className="text-white/60 text-[10px] sm:text-[11px] font-body font-semibold">
                Secure Pay
              </p>
              <p className="text-white/25 text-[9px] sm:text-[10px] font-body">256-bit SSL</p>
            </div>
            <div className="bg-white/3 border border-white/8 rounded-xl sm:rounded-2xl p-2 sm:p-3 text-center">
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
                className="lucide lucide-rotate-ccw text-[#c8f400] mx-auto mb-1"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                <path d="M3 3v5h5"></path>
              </svg>
              <p className="text-white/60 text-[10px] sm:text-[11px] font-body font-semibold">
                Easy Returns
              </p>
              <p className="text-white/25 text-[9px] sm:text-[10px] font-body">30-day policy</p>
            </div>
          </div>

          {categoryProducts.length > 1 && (
            <div className="flex gap-3 mt-6">
              <a
                className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/10 hover:bg-white/15 border border-white/10 rounded-2xl transition-all text-white text-xs sm:text-sm font-body"
                href={`/shop/${prevProduct?.id}`}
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
                  className="lucide lucide-chevron-left"
                >
                  <path d="m15 18-6-6 6-6"></path>
                </svg>{" "}
                Previous
              </a>
              <a
                className="flex-1 flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-[#c8f400] hover:bg-[#e2ff66] text-ink border border-[#c8f400] rounded-2xl transition-all font-heading font-semibold text-xs sm:text-sm text-black"
                href={`/shop/${nextProduct?.id}`}
              >
                Next{" "}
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
                  className="lucide lucide-chevron-right"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        <h2 className="font-heading font-bold text-xl sm:text-2xl mb-4 sm:mb-6 capitalize">Related Products</h2>

        <ProductCard category={product.category}/>
      </div>
    </div>
  );
};

export default ProductPage;