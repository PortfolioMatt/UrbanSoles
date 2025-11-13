import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, Product, CartItem, PaymentInfo, Address, Order, Notification, PaymentMethod } from '../types';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  products: Product[];
  cart: CartItem[];
  currentPage: 'home' | 'products' | 'cart' | 'profile' | 'checkout' | 'orders' | 'userinfo' | 'addresses' | 'payments';
  users: User[];
  notifications: Notification[];
  orders: Order[];
}

type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_USER'; payload: User }
  | { type: 'SET_PAGE'; payload: AppState['currentPage'] }
  | { type: 'ADD_ADDRESS'; payload: Address }
  | { type: 'UPDATE_ADDRESS'; payload: Address }
  | { type: 'DELETE_ADDRESS'; payload: string }
  | { type: 'SET_DEFAULT_ADDRESS'; payload: string }
  | { type: 'ADD_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'UPDATE_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'DELETE_PAYMENT_METHOD'; payload: string }
  | { type: 'SET_DEFAULT_PAYMENT_METHOD'; payload: string }
  | { type: 'ADD_TO_CART'; payload: { product: Product; size: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: string; size: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CREATE_ORDER'; payload: { deliveryMethod: 'pickup' | 'delivery'; deliveryAddress?: Address } };

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  products: [
    {
      id: '1',
      name: 'Urban Runner Pro',
      price: 129.99,
      description: 'Premium running shoes with advanced cushioning technology. Perfect for daily runs and casual wear.',
      images: [
        'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'],
      category: 'Running',
      brand: 'Urban Sole'
    },
    {
      id: '2',
      name: 'Street Style High',
      price: 89.99,
      description: 'Classic high-top sneakers with modern urban design. Comfortable and stylish for everyday wear.',
      images: [
        'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5'],
      category: 'Lifestyle',
      brand: 'Urban Sole'
    },
    {
      id: '3',
      name: 'Business Walker',
      price: 159.99,
      description: 'Professional leather shoes for business and formal occasions. Handcrafted with premium materials.',
      images: [
        'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1598509/pexels-photo-1598509.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
      category: 'Formal',
      brand: 'Urban Sole'
    },
    {
      id: '4',
      name: 'Sport Elite',
      price: 109.99,
      description: 'High-performance athletic shoes designed for serious athletes. Superior support and durability.',
      images: [
        'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5'],
      category: 'Athletic',
      brand: 'Urban Sole'
    },
    {
      id: '5',
      name: 'Casual Comfort',
      price: 79.99,
      description: 'Ultra-comfortable casual shoes for everyday adventures. Lightweight and breathable design.',
      images: [
        'https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1456705/pexels-photo-1456705.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1598508/pexels-photo-1598508.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'],
      category: 'Casual',
      brand: 'Urban Sole'
    },
    {
      id: '6',
      name: 'Adventure Boot',
      price: 199.99,
      description: 'Rugged outdoor boots built for adventure. Waterproof and designed for all-terrain exploration.',
      images: [
        'https://images.pexels.com/photos/1240892/pexels-photo-1240892.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1598509/pexels-photo-1598509.jpeg?auto=compress&cs=tinysrgb&w=500',
        'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=500'
      ],
      sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
      category: 'Outdoor',
      brand: 'Urban Sole'
    }
  ],
  cart: [],
  currentPage: 'home',
  users: [
    {
      id: 'demo-user-123',
      firstName: 'Demo',
      lastName: 'User',
      email: 'demo@test.com',
      password: 'demo123',
      phone: '+1 (555) 123-4567',
      addresses: [
        {
          id: 'addr-1',
          label: 'Home',
          street: '123 Demo Street',
          apartment: 'Apt 4B',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'United States',
          isDefault: true
        },
        {
          id: 'addr-2',
          label: 'Work',
          street: '456 Business Ave',
          apartment: 'Suite 200',
          city: 'New York',
          state: 'NY',
          zipCode: '10002',
          country: 'United States',
          isDefault: false
        }
      ],
      paymentMethods: [
        {
          id: 'payment-1',
          cardholderName: 'Demo User',
          cardNumber: '4567',
          expiryDate: '12/26',
          cardType: 'visa',
          isDefault: true
        },
        {
          id: 'payment-2',
          cardholderName: 'Demo User',
          cardNumber: '8901',
          expiryDate: '08/27',
          cardType: 'mastercard',
          isDefault: false
        }
      ]
    }
  ],
  notifications: [],
  orders: [
    {
      id: 'order-001',
      userId: 'demo-user-123',
      items: [
        {
          product: {
            id: '1',
            name: 'Urban Runner Pro',
            price: 129.99,
            description: 'Premium running shoes with advanced cushioning technology.',
            images: [
              'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=500'
            ],
            sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'],
            category: 'Running',
            brand: 'Urban Sole'
          },
          size: '9',
          quantity: 1,
          price: 129.99
        }
      ],
      total: 129.99,
      deliveryMethod: 'delivery',
      deliveryAddress: {
        id: 'addr-1',
        label: 'Home',
        street: '123 Demo Street',
        apartment: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States',
        isDefault: true
      },
      status: 'completed',
      orderDate: '2024-12-15T10:30:00.000Z',
      estimatedDate: '2024-12-18T15:00:00.000Z'
    },
    {
      id: 'order-002',
      userId: 'demo-user-123',
      items: [
        {
          product: {
            id: '2',
            name: 'Street Style High',
            price: 89.99,
            description: 'Classic high-top sneakers with modern urban design.',
            images: [
              'https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=500'
            ],
            sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5'],
            category: 'Lifestyle',
            brand: 'Urban Sole'
          },
          size: '8.5',
          quantity: 2,
          price: 89.99
        }
      ],
      total: 179.98,
      deliveryMethod: 'pickup',
      status: 'on_the_way',
      orderDate: '2024-12-20T14:15:00.000Z',
      estimatedDate: '2024-12-23T12:00:00.000Z'
    },
    {
      id: 'order-003',
      userId: 'demo-user-123',
      items: [
        {
          product: {
            id: '3',
            name: 'Business Walker',
            price: 159.99,
            description: 'Professional leather shoes for business and formal occasions.',
            images: [
              'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=500'
            ],
            sizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
            category: 'Formal',
            brand: 'Urban Sole'
          },
          size: '9.5',
          quantity: 1,
          price: 159.99
        },
        {
          product: {
            id: '5',
            name: 'Casual Comfort',
            price: 79.99,
            description: 'Ultra-comfortable casual shoes for everyday adventures.',
            images: [
              'https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg?auto=compress&cs=tinysrgb&w=500'
            ],
            sizes: ['6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11'],
            category: 'Casual',
            brand: 'Urban Sole'
          },
          size: '9',
          quantity: 1,
          price: 79.99
        }
      ],
      total: 239.98,
      deliveryMethod: 'delivery',
      deliveryAddress: {
        id: 'addr-2',
        label: 'Work',
        street: '456 Business Ave',
        apartment: 'Suite 200',
        city: 'New York',
        state: 'NY',
        zipCode: '10002',
        country: 'United States',
        isDefault: false
      },
      status: 'ready_for_pickup',
      orderDate: '2024-12-22T09:45:00.000Z',
      estimatedDate: '2024-12-24T16:30:00.000Z'
    },
    {
      id: 'order-004',
      userId: 'demo-user-123',
      items: [
        {
          product: {
            id: '4',
            name: 'Sport Elite',
            price: 109.99,
            description: 'High-performance athletic shoes designed for serious athletes.',
            images: [
              'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=500'
            ],
            sizes: ['6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5'],
            category: 'Athletic',
            brand: 'Urban Sole'
          },
          size: '10',
          quantity: 1,
          price: 109.99
        }
      ],
      total: 109.99,
      deliveryMethod: 'delivery',
      deliveryAddress: {
        id: 'addr-1',
        label: 'Home',
        street: '123 Demo Street',
        apartment: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States',
        isDefault: true
      },
      status: 'preparing',
      orderDate: '2024-12-23T16:20:00.000Z',
      estimatedDate: '2024-12-26T14:00:00.000Z'
    }
  ]
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'REGISTER_USER':
      return { 
        ...state, 
        users: [...state.users, action.payload],
        user: action.payload, 
        isAuthenticated: true 
      };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, cart: [], currentPage: 'home' };
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'ADD_ADDRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          addresses: [...state.user.addresses, action.payload]
        }
      };
    case 'UPDATE_ADDRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          addresses: state.user.addresses.map(addr =>
            addr.id === action.payload.id ? action.payload : addr
          )
        }
      };
    case 'DELETE_ADDRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          addresses: state.user.addresses.filter(addr => addr.id !== action.payload)
        }
      };
    case 'SET_DEFAULT_ADDRESS':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          addresses: state.user.addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === action.payload
          }))
        }
      };
    case 'ADD_PAYMENT_METHOD':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          paymentMethods: [...state.user.paymentMethods, action.payload]
        }
      };
    case 'UPDATE_PAYMENT_METHOD':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          paymentMethods: state.user.paymentMethods.map(method =>
            method.id === action.payload.id ? action.payload : method
          )
        }
      };
    case 'DELETE_PAYMENT_METHOD':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          paymentMethods: state.user.paymentMethods.filter(method => method.id !== action.payload)
        }
      };
    case 'SET_DEFAULT_PAYMENT_METHOD':
      if (!state.user) return state;
      return {
        ...state,
        user: {
          ...state.user,
          paymentMethods: state.user.paymentMethods.map(method => ({
            ...method,
            isDefault: method.id === action.payload
          }))
        }
      };
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(
        item => item.product.id === action.payload.product.id && item.size === action.payload.size
      );
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.product.id && item.size === action.payload.size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload.product, size: action.payload.size, quantity: 1 }]
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => `${item.product.id}-${item.size}` !== action.payload)
      };
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId && item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_NOTIFICATION':
      return { 
        ...state, 
        notifications: [...state.notifications, action.payload] 
      };
    case 'REMOVE_NOTIFICATION':
      return { 
        ...state, 
        notifications: state.notifications.filter(n => n.id !== action.payload) 
      };
    case 'CREATE_ORDER':
      if (!state.user || state.cart.length === 0) return state;
      
      const newOrder: Order = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        userId: state.user.id,
        items: state.cart.map(item => ({
          product: item.product,
          size: item.size,
          quantity: item.quantity,
          price: item.product.price
        })),
        total: state.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0),
        deliveryMethod: action.payload.deliveryMethod,
        deliveryAddress: action.payload.deliveryAddress,
        status: 'preparing',
        orderDate: new Date().toISOString(),
        addresses: [],
        paymentMethods: []
      };
      
      return {
        ...state,
        orders: [...state.orders, newOrder],
        cart: []
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};