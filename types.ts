
export interface Product {
  id: string;
  name: string;
  price: number;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  address: string;
  mobile: string;
  items: { id: string; name: string; quantity: number; price: number }[];
  totalPrice: number;
  orderDate: string;
}

export enum View {
  Home = 'home',
  Product = 'product',
  Success = 'success'
}
