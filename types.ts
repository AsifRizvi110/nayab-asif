
export interface Product {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
  stock?: number;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  amount: number;
  date: string;
  customerName: string;
}

export interface Purchase {
  id: string;
  vendor: string;
  item: string;
  cost: number;
  date: string;
  status: 'Received' | 'Pending' | 'Cancelled';
}

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  quantity: number;
  message: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
