import { useState } from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  cartCount?: number;
}

export default function Header({ cartCount = 3 }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer"
            aria-label="Menu"
          >
            <i className="ri-menu-line text-2xl"></i>
          </button>

          {/* Logo */}
          <div className="flex-1 flex justify-center">
            <Link to="/">
              <img
                src="https://static.readdy.ai/image/b981faa5386cd5a7cacb8bd9659a0c7c/adb1609b968d36187ae3dc54a9445491.png"
                alt="Flor de Pequi - Moda Evangélica"
                className="h-12 md:h-14 object-contain"
              />
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer"
              aria-label="Search"
            >
              <i className="ri-search-line text-xl"></i>
            </button>
            <Link
              to="/login"
              className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer"
              aria-label="Login"
            >
              <i className="ri-user-line text-xl"></i>
            </Link>
            <Link
              to="/cart"
              className="w-10 h-10 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer relative"
              aria-label="Cart"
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

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="px-4 pb-3 md:px-6 lg:px-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar vestidos..."
                className="w-full px-4 py-2 pl-10 text-sm border border-[#D4A017]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A017] bg-white"
              />
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3728]/50"></i>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          <div className="fixed top-0 left-0 w-80 h-full bg-white z-50 shadow-2xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold text-[#4A3728]">Menu</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg cursor-pointer"
                >
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>
              <nav className="space-y-4">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-3 px-4 text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer whitespace-nowrap">
                  Início
                </Link>
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-3 px-4 text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer whitespace-nowrap">
                  Catálogo
                </Link>
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-3 px-4 text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer whitespace-nowrap">
                  Novidades
                </Link>
                <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="block py-3 px-4 text-[#4A3728] hover:bg-[#FAF8F3] rounded-lg transition-colors cursor-pointer whitespace-nowrap">
                  Carrinho
                </Link>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
}
