import type { CartItem } from '../../../mocks/cart';

interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  return (
    <div className="flex gap-4 py-5 border-b border-[#4A3728]/10 last:border-0">
      {/* Thumbnail */}
      <div className="w-24 h-28 md:w-28 md:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-white">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm md:text-base font-semibold text-[#4A3728] leading-snug">
              {item.name}
            </h3>
            <p className="text-xs text-[#4A3728]/60 mt-1">
              Cor: {item.color} &nbsp;|&nbsp; Tamanho: {item.size}
            </p>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="w-7 h-7 flex items-center justify-center text-[#4A3728]/40 hover:text-red-400 transition-colors cursor-pointer flex-shrink-0"
            aria-label="Remover item"
          >
            <i className="ri-delete-bin-line text-lg"></i>
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity Controls */}
          <div className="flex items-center border border-[#4A3728]/20 rounded-lg overflow-hidden">
            <button
              onClick={() => onQuantityChange(item.id, Math.max(1, item.quantity - 1))}
              className="w-9 h-9 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer"
            >
              <i className="ri-subtract-line text-sm"></i>
            </button>
            <span className="w-10 text-center text-sm font-semibold text-[#4A3728]">
              {item.quantity}
            </span>
            <button
              onClick={() => onQuantityChange(item.id, item.quantity + 1)}
              className="w-9 h-9 flex items-center justify-center text-[#4A3728] hover:bg-[#FAF8F3] transition-colors cursor-pointer"
            >
              <i className="ri-add-line text-sm"></i>
            </button>
          </div>

          {/* Price */}
          <p className="text-base md:text-lg font-bold text-[#D4A017]">
            R$ {(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
