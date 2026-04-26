import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../home/components/Header';
import Footer from '../home/components/Footer';
import WhatsAppButton from '../home/components/WhatsAppButton';
import CartItemRow from './components/CartItemRow';
import CouponBox from './components/CouponBox';
import ShippingCalculator from './components/ShippingCalculator';
import { mockCartItems, type CartItem } from '../../mocks/cart';

export default function CartPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>(mockCartItems);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [selectedShipping, setSelectedShipping] = useState<string | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const handleQuantityChange = (id: number, quantity: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handleRemove = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleCouponApply = (code: string, discount: number) => {
    setAppliedCoupon(code);
    setDiscountPercent(discount);
  };

  const handleShippingSelect = (cost: number, label: string) => {
    setShippingCost(cost);
    setSelectedShipping(label);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount + shippingCost;

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => setCheckoutSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <Header cartCount={items.reduce((s, i) => s + i.quantity, 0)} />

      <main className="container mx-auto px-4 py-8 mt-4 max-w-6xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#4A3728]/55 mb-6">
          <Link to="/" className="hover:text-[#D4A017] transition-colors">Início</Link>
          <span>/</span>
          <span className="text-[#4A3728] font-medium">Carrinho</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-serif text-[#4A3728] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
          Meu Carrinho
          {items.length > 0 && (
            <span className="ml-3 text-base font-normal text-[#4A3728]/50">
              ({items.reduce((s, i) => s + i.quantity, 0)} {items.reduce((s, i) => s + i.quantity, 0) === 1 ? 'item' : 'itens'})
            </span>
          )}
        </h1>

        {checkoutSuccess && (
          <div className="mb-6 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-5 py-4 text-green-700">
            <i className="ri-checkbox-circle-fill text-2xl text-green-500"></i>
            <div>
              <p className="font-semibold">Pedido realizado com sucesso!</p>
              <p className="text-sm">Em breve você receberá a confirmação por e-mail.</p>
            </div>
          </div>
        )}

        {items.length === 0 ? (
          /* Empty Cart */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 flex items-center justify-center bg-[#D4A017]/10 rounded-full mb-6">
              <i className="ri-shopping-cart-line text-5xl text-[#D4A017]"></i>
            </div>
            <h2 className="text-xl font-semibold text-[#4A3728] mb-2">Seu carrinho está vazio</h2>
            <p className="text-[#4A3728]/60 mb-8 max-w-xs">
              Explore nossa coleção e adicione peças incríveis ao seu carrinho.
            </p>
            <Link
              to="/"
              className="px-8 py-3 bg-[#D4A017] hover:bg-[#B8900F] text-white font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Explorar Coleção
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Items + Coupon + Shipping */}
            <div className="lg:col-span-2 space-y-6">
              {/* Cart Items */}
              <div className="bg-white rounded-xl shadow-sm border border-[#4A3728]/8 px-5">
                {items.map(item => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                  />
                ))}
              </div>

              {/* Continue Shopping */}
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-[#4A3728]/60 hover:text-[#D4A017] transition-colors cursor-pointer"
              >
                <i className="ri-arrow-left-line"></i>
                Continuar comprando
              </Link>

              {/* Coupon */}
              <CouponBox onApply={handleCouponApply} appliedCoupon={appliedCoupon} />

              {/* Shipping */}
              <ShippingCalculator
                onShippingSelect={handleShippingSelect}
                selectedShipping={selectedShipping}
              />
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-[#4A3728]/8 p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-[#4A3728] mb-5 pb-4 border-b border-[#4A3728]/10">
                  Resumo do Pedido
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#4A3728]/70">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#4A3728]">R$ {subtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-1">
                        <i className="ri-coupon-3-line"></i>
                        Desconto ({discountPercent}%)
                      </span>
                      <span className="font-medium">- R$ {discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#4A3728]/70">
                    <span className="flex items-center gap-1">
                      <i className="ri-truck-line"></i>
                      Frete
                    </span>
                    <span className="font-medium text-[#4A3728]">
                      {selectedShipping
                        ? shippingCost === 0
                          ? 'Grátis'
                          : `R$ ${shippingCost.toFixed(2)}`
                        : 'A calcular'}
                    </span>
                  </div>

                  {subtotal >= 200 && shippingCost > 0 && (
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <i className="ri-information-line"></i>
                      Você tem frete grátis disponível acima de R$ 200!
                    </p>
                  )}
                </div>

                <div className="border-t border-[#4A3728]/10 mt-5 pt-5">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-base font-bold text-[#4A3728]">Total</span>
                    <span className="text-2xl font-bold text-[#D4A017]">
                      R$ {total.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full bg-[#D4A017] hover:bg-[#B8900F] text-white py-4 rounded-lg font-semibold text-base transition-all shadow-md hover:shadow-lg cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
                  >
                    <i className="ri-lock-line text-lg"></i>
                    Finalizar Compra
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-4 text-[#4A3728]/40">
                    <div className="flex items-center gap-1 text-xs">
                      <i className="ri-shield-check-line text-sm"></i>
                      <span>Compra segura</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <i className="ri-lock-2-line text-sm"></i>
                      <span>SSL criptografado</span>
                    </div>
                  </div>

                  {/* Payment Icons */}
                  <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
                    {['ri-visa-line', 'ri-mastercard-line', 'ri-bank-card-line'].map((icon, i) => (
                      <div key={i} className="w-10 h-7 flex items-center justify-center bg-[#FAF8F3] rounded border border-[#4A3728]/10">
                        <i className={`${icon} text-[#4A3728]/50 text-base`}></i>
                      </div>
                    ))}
                    <div className="w-10 h-7 flex items-center justify-center bg-[#FAF8F3] rounded border border-[#4A3728]/10">
                      <i className="ri-barcode-line text-[#4A3728]/50 text-base"></i>
                    </div>
                    <div className="w-10 h-7 flex items-center justify-center bg-[#FAF8F3] rounded border border-[#4A3728]/10">
                      <span className="text-[8px] font-bold text-[#4A3728]/50">PIX</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
