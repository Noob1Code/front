import { products } from './products';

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

export const mockCartItems: CartItem[] = [
  {
    id: 1,
    productId: 1,
    name: products[0].name,
    image: products[0].image,
    price: products[0].price,
    size: 'M',
    color: 'Branco',
    quantity: 1,
  },
  {
    id: 2,
    productId: 2,
    name: products[1].name,
    image: products[1].image,
    price: products[1].price,
    size: 'P',
    color: 'Bege',
    quantity: 2,
  },
  {
    id: 3,
    productId: 5,
    name: products[4].name,
    image: products[4].image,
    price: products[4].price,
    size: 'G',
    color: 'Branco',
    quantity: 1,
  },
];
