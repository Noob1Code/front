import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../../mocks/products';

interface ProductGridProps {
  selectedCategory: string;
  selectedColor: string;
  selectedSize: string;
  sortBy: string;
}

export default function ProductGrid({
  selectedCategory,
  selectedColor,
  selectedSize,
  sortBy,
}: ProductGridProps) {
  const [addedToCart, setAddedToCart] = useState<number[]>([]);

  const handleAddToCart = (productId: number) => {
    setAddedToCart([...addedToCart, productId]);
    setTimeout(() => {
      setAddedToCart(addedToCart.filter((id) => id !== productId));
    }, 2000);
  };

  // Filter products
  let filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === 'all' || selectedCategory === 'todos' || product.category === selectedCategory;
    const colorMatch =
      selectedColor === 'all' || selectedColor === 'todas' || product.color === selectedColor;
    const sizeMatch =
      selectedSize === 'all' || product.sizes.includes(selectedSize);
    return categoryMatch && colorMatch && sizeMatch;
  });

  // Sort products
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section className="px-4 py-8 md:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            data-product-shop
          >
            <Link to={`/product/${product.id}`}>
              <div className="relative aspect-[3/4] w-full h-full overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
            <div className="p-3 md:p-4">
              <Link to={`/product/${product.id}`}>
                <h3 className="text-sm md:text-base font-semibold text-[#4A3728] mb-1 line-clamp-2 hover:text-[#D4A017] transition-colors cursor-pointer">
                  {product.name}
                </h3>
              </Link>
              <p className="text-lg md:text-xl font-bold text-[#D4A017] mb-3">
                R$ {product.price.toFixed(2)}
              </p>
              
              {/* Size Buttons */}
              <div className="flex items-center gap-1 mb-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className="w-8 h-8 flex items-center justify-center text-xs font-semibold border border-[#D4A017]/30 text-[#4A3728] rounded hover:bg-[#D4A017]/10 transition-colors cursor-pointer"
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(product.id)}
                className={`w-full py-2 rounded-lg font-semibold text-sm transition-all cursor-pointer whitespace-nowrap ${
                  addedToCart.includes(product.id)
                    ? 'bg-green-500 text-white'
                    : 'bg-[#D4A017] hover:bg-[#B8900F] text-white'
                }`}
              >
                {addedToCart.includes(product.id) ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="ri-check-line"></i>
                    Adicionado
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <i className="ri-shopping-cart-line"></i>
                    Adicionar
                  </span>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}