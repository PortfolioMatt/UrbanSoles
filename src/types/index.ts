export interface Address {
  id: string;
  label: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  category: string;
  brand: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface PaymentMethod {
  id: string;
  cardholderName: string;
  cardNumber: string; // Last 4 digits only for display
  expiryDate: string;
  cardType: 'visa' | 'mastercard';
  isDefault: boolean;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

export interface OrderItem {
  product: Product;
  size: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  deliveryMethod: 'pickup' | 'delivery';
  deliveryAddress?: Address;
  status: 'preparing' | 'ready_for_pickup' | 'on_the_way' | 'completed';
  orderDate: string;
  estimatedDate?: string;
}