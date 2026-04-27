import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext'; // Importação necessária

export default function Header() {
  const { cartItems } = useCart(); // Pegando os itens reais do carrinho
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Calcula o total de itens (soma das quantidades de cada produto)
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors"
        >
          <i className="ri-menu-line text-2xl"></i>
        </button>

        <div className="flex-1 flex justify-center">
          <Link to="/">
            <img
              src="https://static.readdy.ai/image/b981faa5386cd5a7cacb8bd9659a0c7c/adb1609b968d36187ae3dc54a9445491.png"
              alt="Flor de Pequi"
              className="h-12 md:h-14 object-contain"
            />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg relative"
          >
            <i className="ri-shopping-cart-line text-xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D4A017] text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}