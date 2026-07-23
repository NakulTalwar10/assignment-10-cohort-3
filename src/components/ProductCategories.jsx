import { useState } from "react";
import { useNavigate } from "react-router";

const ProductCategories = ({ categories }) => {
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const itemsPerPage = 8;
  
  const totalPages = Math.ceil(categories.length / itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const visibleCategories = categories.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading font-bold text-lg sm:text-xl">Shop by Category</h2>
        <a
          className="text-[#d5ec58] text-xs sm:text-sm hover:text-volt-light transition-colors flex items-center gap-1"
          href="/shop"
        >
          View All{" "}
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
            className="lucide lucide-arrow-right"
          >
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </a>
      </div>

      <div className="relative">
        <button
          onClick={handlePrev}
          className="absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chevron-left"
          >
            <path d="m15 18-6-6 6-6"></path>
          </svg>
        </button>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {categories.length > 0 ? visibleCategories.map((category, key) => (
            <div
              key={key}
              className="bg-white/10 p-3 sm:p-5 rounded-full text-xs sm:text-sm hover:bg-white/20 transition-colors cursor-pointer text-center truncate"
              onClick={() => navigate(`/shop?category=${category}`)}
            >
              {category}
            </div>
          )) : <p className="text-gray-400 col-span-4 text-center">Loading categories...</p>}
        </div>

        <button
          onClick={handleNext}
          className="absolute -right-2 sm:-right-3 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-chevron-right"
          >
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        </button>
      </div>

      {categories.length > 0 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? "bg-[#d5ec58]" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductCategories;