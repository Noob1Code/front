import { useState } from 'react';

interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedColor: string;
  setSelectedColor: (value: string) => void;
  selectedSize: string;
  setSelectedSize: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

export default function Filters({
  selectedCategory,
  setSelectedCategory,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
  sortBy,
  setSortBy,
}: FiltersProps) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isColorOpen, setIsColorOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const categories = ['Todos', 'Vestidos', 'Saias', 'Blusas', 'Conjuntos'];
  const colors = ['Todas', 'Branco', 'Bege', 'Mostarda', 'Marrom', 'Azul', 'Rosa'];
  const sizes = ['P', 'M', 'G'];
  const sortOptions = [
    { value: 'newest', label: 'Mais Recentes' },
    { value: 'price-low', label: 'Menor Preço' },
    { value: 'price-high', label: 'Maior Preço' },
  ];

  return (
    <section className="bg-white border-b border-[#D4A017]/20 sticky top-[60px] md:top-[68px] z-40">
      <div className="px-4 py-4 md:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsCategoryOpen(!isCategoryOpen);
                setIsColorOpen(false);
                setIsSortOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#FAF8F3] hover:bg-[#D4A017]/10 text-[#4A3728] rounded-lg border border-[#D4A017]/30 transition-colors cursor-pointer whitespace-nowrap text-sm"
            >
              <span>Categoria</span>
              <i className="ri-arrow-down-s-line"></i>
            </button>
            {isCategoryOpen && (
              <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-[#D4A017]/20 py-2 min-w-[160px] z-50">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat.toLowerCase());
                      setIsCategoryOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsColorOpen(!isColorOpen);
                setIsCategoryOpen(false);
                setIsSortOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#FAF8F3] hover:bg-[#D4A017]/10 text-[#4A3728] rounded-lg border border-[#D4A017]/30 transition-colors cursor-pointer whitespace-nowrap text-sm"
            >
              <span>Cor</span>
              <i className="ri-arrow-down-s-line"></i>
            </button>
            {isColorOpen && (
              <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-[#D4A017]/20 py-2 min-w-[140px] z-50">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedColor(color.toLowerCase());
                      setIsColorOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {color}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Size Buttons */}
          <div className="flex items-center gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(selectedSize === size ? 'all' : size)}
                className={`w-10 h-10 flex items-center justify-center rounded-lg border-2 font-semibold text-sm transition-all cursor-pointer ${
                  selectedSize === size
                    ? 'bg-[#D4A017] border-[#D4A017] text-white'
                    : 'bg-white border-[#D4A017]/30 text-[#4A3728] hover:border-[#D4A017]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="relative ml-auto">
            <button
              onClick={() => {
                setIsSortOpen(!isSortOpen);
                setIsCategoryOpen(false);
                setIsColorOpen(false);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-[#FAF8F3] hover:bg-[#D4A017]/10 text-[#4A3728] rounded-lg border border-[#D4A017]/30 transition-colors cursor-pointer whitespace-nowrap text-sm"
            >
              <span>Ordenar</span>
              <i className="ri-arrow-down-s-line"></i>
            </button>
            {isSortOpen && (
              <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-lg border border-[#D4A017]/20 py-2 min-w-[160px] z-50">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSortBy(option.value);
                      setIsSortOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}