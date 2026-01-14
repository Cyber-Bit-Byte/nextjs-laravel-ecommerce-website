
export interface Product {
  id: string;
  name: string;
  category: 'Laptops' | 'Components' | 'Peripherals' | 'Monitors' | 'Storage';
  price: number;
  description: string;
  specs: string[];
  imageUrl: string;
  stock: number;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export type View = 'home' | 'products' | 'login' | 'details' | 'category';
