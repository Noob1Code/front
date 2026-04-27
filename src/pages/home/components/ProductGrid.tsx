import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../../mocks/products';
import { useCart } from '../../../contexts/CartContext'; // Importação do contexto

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
  const { addToCart } = useCart(); // Usando a função global de adicionar
  const [animatingItems, setAnimatingItems] = useState<number[]>([]);

  const handleAddToCart = (product: any) => {
    // Adiciona ao carrinho global
    // Usamos 'M' como padrão caso não tenha tamanho selecionado no grid
    addToCart(product, 'M', product.color); 
    
    // Feedback visual temporário no botão
    setAnimatingItems([...animatingItems, product.id]);
    setTimeout(() => {
      setAnimatingItems(prev => prev.filter((id) => id !== product.id));
    }, 2000);
  };

  // Lógica de filtro e ordenação (mantida do seu código original)
  let filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === 'all' || selectedCategory === 'todos' || product.category === selectedCategory;
    const colorMatch =
      selectedColor === 'all' || selectedColor === 'todas' || product.color === selectedColor;
    const sizeMatch =
      selectedSize === 'all' || product.sizes.includes(selectedSize);
    return categoryMatch && colorMatch && sizeMatch;
  });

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
                <h3 className="text-sm md:text-base font-semibold text-[#4A3728] mb-1 line-clamp-2 hover:text-[#D4A017] transition-colors">
                  {product.name}
                </h3>
              </Link>
              <p className="text-lg md:text-xl font-bold text-[#D4A017] mb-3">
                R$ {product.price.toFixed(2)}
              </p>
              
              <button
                onClick={() => handleAddToCart(product)}
                className={`w-full py-2 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                  animatingItems.includes(product.id)
                    ? 'bg-green-500 text-white'
                    : 'bg-[#D4A017] hover:bg-[#B8900F] text-white'
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <i className={animatingItems.includes(product.id) ? "ri-check-line" : "ri-shopping-cart-line"}></i>
                  {animatingItems.includes(product.id) ? 'Adicionado' : 'Adicionar'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}