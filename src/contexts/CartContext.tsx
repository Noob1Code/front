import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { products } from '../mocks/products';

export interface CartItem {
  id: number;
  productId: number;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: any, size: string, color: string) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: any, size: string, color: string) => {
    setCartItems(prev => {
      // AJUSTE AQUI: Agora verificamos ID, Tamanho E Cor
      const existing = prev.find(item =>
        item.productId === product.id &&
        item.size === size &&
        item.color === color
      );

      if (existing) {
        // Se os três forem iguais, aí sim somamos a quantidade
        return prev.map(item =>
          (item.productId === product.id && item.size === size && item.color === color)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Se mudar a cor ou o tamanho, ele cairá aqui e criará um novo item na lista
      return [...prev, {
        id: Date.now(), // ID único para a linha do carrinho
        productId: product.id,
        name: product.name,
        image: product.image || product.images[0],
        price: product.price,
        size,
        color,
        quantity: 1
      }];
    });
  };

  const removeFromCart = (id: number) => setCartItems(prev => prev.filter(i => i.id !== id));
  const updateQuantity = (id: number, quantity: number) =>
    setCartItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};