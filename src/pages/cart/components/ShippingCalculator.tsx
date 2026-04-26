import { useState } from 'react';

interface ShippingCalculatorProps {
  onShippingSelect: (cost: number, label: string) => void;
  selectedShipping: string | null;
}

interface ShippingOption {
  id: string;
  label: string;
  days: string;
  cost: number;
}

export default function ShippingCalculator({ onShippingSelect, selectedShipping }: ShippingCalculatorProps) {
  const [cep, setCep] = useState('');
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatCep = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    if (digits.length > 5) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    return digits;
  };

  const handleCalculate = () => {
    const digits = cep.replace(/\D/g, '');
    if (digits.length !== 8) {
      setError('Digite um CEP válido com 8 dígitos.');
      setOptions([]);
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setOptions([
        { id: 'pac', label: 'PAC (Correios)', days: '7 a 12 dias úteis', cost: 18.90 },
        { id: 'sedex', label: 'SEDEX (Correios)', days: '2 a 4 dias úteis', cost: 34.50 },
        { id: 'express', label: 'Entrega Expressa', days: '1 dia útil', cost: 49.90 },
      ]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-[#4A3728]/8">
      <h3 className="text-sm font-semibold text-[#4A3728] mb-3 flex items-center gap-2">
        <i className="ri-truck-line text-[#D4A017] text-base"></i>
        Calcular Frete
      </h3>

      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={cep}
          onChange={(e) => { setCep(formatCep(e.target.value)); setError(''); }}
          onKeyDown={(e) => e.key === 'Enter' && handleCalculate()}
          placeholder="00000-000"
          className="flex-1 px-4 py-2.5 text-sm border border-[#4A3728]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4A017]/40 bg-[#FAF8F3] text-[#4A3728] placeholder-[#4A3728]/40"
        />
        <button
          onClick={handleCalculate}
          disabled={loading}
          className="px-4 py-2.5 bg-[#4A3728] hover:bg-[#3a2a1e] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
        >
          {loading ? (
            <i className="ri-loader-4-line animate-spin"></i>
          ) : (
            'Calcular'
          )}
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-500 mb-2 flex items-center gap-1">
          <i className="ri-error-warning-line"></i> {error}
        </p>
      )}

      {options.length > 0 && (
        <div className="space-y-2 mt-3">
          {options.map((opt) => (
            <label
              key={opt.id}
              className={`flex items-center justify-between px-4 py-3 rounded-lg border cursor-pointer transition-all ${
                selectedShipping === opt.id
                  ? 'border-[#D4A017] bg-[#D4A017]/5'
                  : 'border-[#4A3728]/15 hover:border-[#D4A017]/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="shipping"
                  value={opt.id}
                  checked={selectedShipping === opt.id}
                  onChange={() => onShippingSelect(opt.cost, opt.id)}
                  className="accent-[#D4A017]"
                />
                <div>
                  <p className="text-sm font-medium text-[#4A3728]">{opt.label}</p>
                  <p className="text-xs text-[#4A3728]/55">{opt.days}</p>
                </div>
              </div>
              <span className="text-sm font-bold text-[#D4A017]">
                {opt.cost === 0 ? 'Grátis' : `R$ ${opt.cost.toFixed(2)}`}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
