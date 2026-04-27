import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../home/components/Header';
import Footer from '../home/components/Footer';
import WhatsAppButton from '../home/components/WhatsAppButton';
import { products } from '../../mocks/products';
import { useCart } from '../../contexts/CartContext';

export default function ProductPage() {

  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF8F3]">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-semibold text-[#4A3728] mb-4">Produto não encontrado</h1>
          <Link to="/" className="text-[#D4A017] hover:underline">
            Voltar para a página inicial
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Por favor, selecione um tamanho');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize, product.colors[selectedColor].label);
    }

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Olá! Tenho interesse no produto:\n${product.name}\nTamanho: ${selectedSize || 'A definir'}\nCor: ${product.colors[selectedColor].label}\nPreço: R$ ${product.price.toFixed(2)}`
    );
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Header />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 mt-20">
        <nav className="flex items-center gap-2 text-sm text-[#4A3728]/60">
          <Link to="/" className="hover:text-[#D4A017] transition-colors">
            Início
          </Link>
          <span>/</span>
          <Link to="/" className="hover:text-[#D4A017] transition-colors">
            Catálogo
          </Link>
          <span>/</span>
          <span className="text-[#4A3728]">{product.name}</span>
        </nav>
      </div>

      {/* Product Detail Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div
              className="relative w-full h-[500px] md:h-[600px] bg-white rounded-lg overflow-hidden cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className={`w-full h-full object-cover object-top transition-transform duration-300 ${isZoomed ? 'scale-150' : 'scale-100'
                  }`}
              />
              {isZoomed && (
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm text-[#4A3728]">
                  Clique para fechar
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-full h-24 md:h-32 bg-white rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${selectedImage === index
                      ? 'border-[#D4A017] shadow-md'
                      : 'border-transparent hover:border-[#D4A017]/50'
                    }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} - ${index + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif text-[#4A3728] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {product.name}
              </h1>
              <p className="text-3xl md:text-4xl font-bold text-[#D4A017]">
                R$ {product.price.toFixed(2)}
              </p>
            </div>

            <div className="border-t border-[#4A3728]/10 pt-6">
              <p className="text-[#4A3728]/80 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Color Selector */}
            <div>
              <h3 className="text-sm font-semibold text-[#4A3728] mb-3">
                Cor: <span className="font-normal">{product.colors[selectedColor].label}</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer ${selectedColor === index
                        ? 'border-[#D4A017] shadow-lg scale-110'
                        : 'border-[#4A3728]/20 hover:border-[#D4A017]/50'
                      }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.label}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <h3 className="text-sm font-semibold text-[#4A3728] mb-3">
                Tamanho: {selectedSize && <span className="font-normal">{selectedSize}</span>}
              </h3>
              <div className="flex gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-14 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${selectedSize === size
                        ? 'bg-[#D4A017] text-white shadow-lg'
                        : 'bg-white text-[#4A3728] border border-[#4A3728]/20 hover:border-[#D4A017]'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-sm font-semibold text-[#4A3728] mb-3">Quantidade</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-white border border-[#4A3728]/20 rounded-lg hover:border-[#D4A017] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-subtract-line text-[#4A3728]"></i>
                </button>
                <span className="w-12 text-center font-semibold text-[#4A3728]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-white border border-[#4A3728]/20 rounded-lg hover:border-[#D4A017] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-add-line text-[#4A3728]"></i>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#D4A017] hover:bg-[#B8900F] text-white py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
              >
                <i className="ri-shopping-cart-line text-xl"></i>
                {addedToCart ? 'Adicionado ao Carrinho!' : 'Adicionar ao Carrinho'}
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
              >
                <i className="ri-whatsapp-line text-xl"></i>
                Chamar no WhatsApp
              </button>
            </div>

            {/* Product Features */}
            <div className="border-t border-[#4A3728]/10 pt-6 space-y-3">
              <div className="flex items-center gap-3 text-[#4A3728]/80">
                <i className="ri-truck-line text-xl text-[#D4A017]"></i>
                <span className="text-sm">Frete grátis para compras acima de R$ 200</span>
              </div>
              <div className="flex items-center gap-3 text-[#4A3728]/80">
                <i className="ri-arrow-left-right-line text-xl text-[#D4A017]"></i>
                <span className="text-sm">Troca grátis em até 30 dias</span>
              </div>
              <div className="flex items-center gap-3 text-[#4A3728]/80">
                <i className="ri-shield-check-line text-xl text-[#D4A017]"></i>
                <span className="text-sm">Compra 100% segura</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl md:text-3xl font-serif text-[#4A3728] mb-8 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Você também pode gostar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" data-product-shop>
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                to={`/product/${relatedProduct.id}`}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="w-full h-64 overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-[#4A3728] mb-2 line-clamp-2">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-lg font-bold text-[#D4A017] mb-3">
                    R$ {relatedProduct.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <WhatsAppButton />
      <Footer />
    </div>
  );
}