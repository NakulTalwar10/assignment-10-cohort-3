import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import axios from "axios";
import { useCart } from "../context/CartContext";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(() => {
    return searchParams.get("category") || "all";
  });
  const [sortOption, setSortOption] = useState("default");
  const navigate = useNavigate();
  const { addToCart, openCart } = useCart();

  const sortLabels = {
    default: "Featured",
    "price-asc": "Price: Low → High",
    "price-desc": "Price: High → Low",
    "rating-desc": "Top Rated",
    "rating-asc": "Lowest Rated",
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch (error) {
        console.log("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.brand?.toLowerCase().includes(term),
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "rating-asc":
        result.sort((a, b) => a.rating - b.rating);
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, selectedCategory, sortOption, products]);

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
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${i < fullStars ? "text-amber-400 fill-amber-400" : "text-white/20"}`}
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
        </svg>,
      );
    }
    return stars;
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product);
    openCart();
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    if (selectedCategory !== "all") {
      params.set("category", selectedCategory);
    } else {
      params.delete("category");
    }
    setSearchParams(params, { replace: true });
  }, [selectedCategory]);

  const clearSearch = () => setSearchTerm("");
  const clearCategory = () => setSelectedCategory("all");
  const clearSort = () => setSortOption("default");

  const hasActiveFilters =
    searchTerm.trim() || selectedCategory !== "all" || sortOption !== "default";

  return (
    <div className="px-4 sm:px-8 md:px-12 lg:px-16 py-6 sm:py-8 lg:py-12">
      <div className="mb-6 sm:mb-8">
        <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl mb-2">
          All Products
        </h1>
        <p className="text-white/40 font-body text-xs sm:text-sm">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"} found
        </p>
      </div>

      <div className="mb-8 sm:mb-10">
        <div className="flex flex-col sm:flex-row gap-3 mb-3">
          <div className="relative flex-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-search absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              className="field pl-10 pr-8 h-10 w-full border border-white/20 bg-black text-white placeholder:text-white/30 rounded-2xl text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative w-full sm:w-auto">
            <select
              className="field h-10 pr-8 appearance-none cursor-pointer min-w-0 sm:min-w-40 w-full bg-black border border-white/20 text-white rounded-2xl px-3 text-sm"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all" className="bg-black text-white">
                All Categories
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-black text-white">
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </div>

          <div className="relative w-full sm:w-auto">
            <select
              className="field h-10 pr-8 appearance-none cursor-pointer min-w-0 sm:min-w-45 w-full bg-black border border-white/20 text-white rounded-2xl px-3 text-sm"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default" className="bg-black text-white">Featured</option>
              <option value="price-asc" className="bg-black text-white">Price: Low → High</option>
              <option value="price-desc" className="bg-black text-white">Price: High → Low</option>
              <option value="rating-desc" className="bg-black text-white">Top Rated</option>
              <option value="rating-asc" className="bg-black text-white">Lowest Rated</option>
            </select>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-4">
            {searchTerm.trim() && (
              <span className="badge bg-[#c8f400]/10 text-[#c8f400] border border-[#c8f400]/30 text-xs gap-1.5 px-3 py-1.5 rounded-full">
                "{searchTerm}"
                <button onClick={clearSearch} className="hover:text-white transition-colors ml-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-x"
                  >
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </span>
            )}
            {selectedCategory !== "all" && (
              <span className="badge bg-[#c8f400]/10 text-[#c8f400] border border-[#c8f400]/30 text-xs gap-1.5 px-3 py-1.5 rounded-full">
                {selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
                <button onClick={clearCategory} className="hover:text-white transition-colors ml-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-x"
                  >
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </span>
            )}
            {sortOption !== "default" && (
              <span className="badge bg-[#c8f400]/10 text-[#c8f400] border border-[#c8f400]/30 text-xs gap-1.5 px-3 py-1.5 rounded-full">
                {sortLabels[sortOption]}
                <button onClick={clearSort} className="hover:text-white transition-colors ml-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-x"
                  >
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      <div>
        {loading ? (
          <p className="text-white/50 text-center py-10">Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/40 text-lg mb-2">No products found</p>
            <p className="text-white/20 text-sm">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filteredProducts.map((product, index) => (
              <a
                key={product.id}
                className="product-card flex flex-col group animate-fade-up border border-white/8 hover:border-white/20 transition-colors duration-200 rounded-2xl overflow-hidden"
                href={`/shop/${product.id}`}
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/shop/${product.id}`);
                }}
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
                    <span className="text-white/30 text-[10px]">
                      ({product.reviews?.length || 0})
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-2 sm:pt-3 border-t border-white/6">
                    <span className="font-heading font-bold text-[#c8f400] text-base sm:text-lg">
                      ₹{product.price}
                    </span>
                    <button
                      onClick={(e) => handleAddToCart(e, product)}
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
                        className="lucide lucide-shopping-cart"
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
      </div>
    </div>
  );
};

export default Shop;