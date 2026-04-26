import { useState } from 'react';

interface CouponBoxProps {
  onApply: (code: string, discount: number) => void;
  appliedCoupon: string | null;
}

const VALID_COUPONS: Record<string, number> = {
  'FLORPEQUI10': 10,
  'BEMVINDA15': 15,
  'NOVIDADE20': 20,
};

export default function CouponBox({ onApply, appliedCoupon }: CouponBoxProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleApply = () => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setError('Digite um cupom válido.');
      setSuccess('');
      return;
    }
    if (VALID_COUPONS[trimmed] !== undefined) {
      onApply(trimmed, VALID_COUPONS[trimmed]);
      setSuccess(`Cupom aplicado! ${VALID_COUPONS[trimmed]}% de desconto.`);
      setError('');
    } else {
      setError('Cupom inválido ou expirado.');
      setSuccess('');
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-[#4A3728]/8">
      <h3 className="text-sm font-semibold text-[#4A3728] mb-3 flex items-center gap-2">
        <i className="ri-coupon-3-line text-[#D4A017] text-base"></i>
        Cupom de Desconto
      </h3>

      {appliedCoupon ? (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
          <i className="ri-checkbox-circle-line text-green-500 text-lg"></i>
          <span className="text-sm text-green-700 font-medium">
            Cupom <strong>{appliedCoupon}</strong> aplicado!
          </span>
        </div>
      ) : (
        <>
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => { setCode(e.target.value); setError(''); setSuccess(''); }}
              onKeyDown={(e) => e.key === 'Enter' && handleApply()}
              placeholder="Digite seu cupom"
              className="flex-1 px-4 py-2.5 text-sm border border-[#4A3728]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A017]/40 bg-[#FAF8F3] text-[#4A3728] placeholder-[#4A3728]/40"
            />
            <button
              onClick={handleApply}
              className="px-4 py-2.5 bg-[#4A3728] hover:bg-[#3a2a1e] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Aplicar
            </button>
          </div>
          {error && (
            <p className="text-xs text-red-500 mt-2 flex items-center gap-1">
              <i className="ri-error-warning-line"></i> {error}
            </p>
          )}
          {success && (
            <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
              <i className="ri-checkbox-circle-line"></i> {success}
            </p>
          )}
        </>
      )}
    </div>
  );
}
