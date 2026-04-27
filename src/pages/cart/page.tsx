import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../home/components/Header';
import Footer from '../home/components/Footer';
import WhatsAppButton from '../home/components/WhatsAppButton';
import CartItemRow from './components/CartItemRow';
import CouponBox from './components/CouponBox';
import ShippingCalculator from './components/ShippingCalculator';
import { useCart } from '../../contexts/CartContext'; // Importação do contexto global

export default function CartPage() {
  // Substituímos o state local pelas funções do Contexto
  const { cartItems, updateQuantity, removeFromCart } = useCart();
  
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [selectedShipping, setSelectedShipping] = useState<string | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount + shippingCost;

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    // Aqui no futuro você conectará ao seu backend Java para processar o pedido
    setTimeout(() => setCheckoutSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Header />

      <main className="container mx-auto px-4 py-8 mt-4 max-w-6xl">
        <h1 className="text-2xl md:text-3xl font-serif text-[#4A3728] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
          Meu Carrinho
          {cartItems.length > 0 && (
            <span className="ml-3 text-base font-normal text-[#4A3728]/50">
              ({cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'})
            </span>
          )}
        </h1>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <i className="ri-shopping-cart-line text-5xl text-[#D4A017] mb-6"></i>
            <h2 className="text-xl font-semibold text-[#4A3728] mb-2">Seu carrinho está vazio</h2>
            <Link to="/" className="px-8 py-3 bg-[#D4A017] text-white rounded-lg">Explorar Coleção</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-[#4A3728]/8 px-5">
                {cartItems.map(item => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onQuantityChange={updateQuantity} // Função do contexto
                    onRemove={removeFromCart}       // Função do contexto
                  />
                ))}
              </div>
              <CouponBox onApply={(code, disc) => { setAppliedCoupon(code); setDiscountPercent(disc); }} appliedCoupon={appliedCoupon} />
              <ShippingCalculator onShippingSelect={(cost, label) => { setShippingCost(cost); setSelectedShipping(label); }} selectedShipping={selectedShipping} />
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-6 sticky top-24 border border-[#4A3728]/8">
                <h2 className="text-lg font-semibold mb-5 pb-4 border-b">Resumo do Pedido</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  {/* ... cálculos de frete e desconto ... */}
                </div>
                <div className="border-t mt-5 pt-5">
                  <div className="flex justify-between mb-6">
                    <span className="font-bold">Total</span>
                    <span className="text-2xl font-bold text-[#D4A017]">R$ {total.toFixed(2)}</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full bg-[#D4A017] text-white py-4 rounded-lg font-semibold">
                    Finalizar Compra
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}