import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, Address, PaymentMethod } from '@shared/types';

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  deliveryAddress: Address | null;
  paymentMethod: PaymentMethod | null;
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_DELIVERY_ADDRESS'; payload: Address }
  | { type: 'SET_PAYMENT_METHOD'; payload: PaymentMethod }
  | { type: 'LOAD_CART_DATA'; payload: Partial<CartState> };

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalAmount: 0,
  deliveryAddress: null,
  paymentMethod: null,
  addresses: [
    {
      id: '1',
      type: 'home',
      name: 'Home',
      address: '123 Main Street, Sector 15, Noida, UP 201301',
      landmark: 'Near Metro Station',
      phone: '+91 9876543210',
      isDefault: true
    },
    {
      id: '2',
      type: 'work',
      name: 'Office',
      address: '456 Corporate Tower, Cyber City, Gurgaon, HR 122002',
      landmark: 'Building B, Floor 7',
      phone: '+91 9876543210',
      isDefault: false
    }
  ],
  paymentMethods: [
    {
      id: '1',
      type: 'upi',
      name: 'Google Pay',
      details: 'user@oksbi',
      isDefault: true
    },
    {
      id: '2',
      type: 'card',
      name: 'HDFC Credit Card',
      details: '**** **** **** 1234',
      isDefault: false
    },
    {
      id: '3',
      type: 'wallet',
      name: 'Paytm Wallet',
      details: '₹2,450 available',
      isDefault: false
    },
    {
      id: '4',
      type: 'cod',
      name: 'Cash on Delivery',
      details: 'Pay when you receive',
      isDefault: false
    }
  ]
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => 
        item.id === action.payload.id && 
        JSON.stringify(item.variants) === JSON.stringify(action.payload.variants)
      );
      
      let newItems;
      if (existingItem) {
        newItems = state.items.map(item =>
          item.id === action.payload.id && 
          JSON.stringify(item.variants) === JSON.stringify(action.payload.variants)
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        newItems = [...state.items, action.payload];
      }
      
      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { ...state, items: newItems, totalItems, totalAmount };
    }
    
    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload);
      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { ...state, items: newItems, totalItems, totalAmount };
    }
    
    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: Math.max(0, action.payload.quantity) }
          : item
      ).filter(item => item.quantity > 0);
      
      const totalItems = newItems.reduce((sum, item) => sum + item.quantity, 0);
      const totalAmount = newItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      return { ...state, items: newItems, totalItems, totalAmount };
    }
    
    case 'CLEAR_CART':
      return { ...state, items: [], totalItems: 0, totalAmount: 0 };
    
    case 'SET_DELIVERY_ADDRESS':
      return { ...state, deliveryAddress: action.payload };
    
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload };
    
    case 'LOAD_CART_DATA':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
}

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setDeliveryAddress: (address: Address) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
} | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartData = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART_DATA', payload: cartData });
      } catch (error) {
        console.error('Error loading cart data:', error);
      }
    }
    
    // Set default address and payment method
    const defaultAddress = state.addresses.find(addr => addr.isDefault);
    const defaultPayment = state.paymentMethods.find(method => method.isDefault);
    
    if (defaultAddress) {
      dispatch({ type: 'SET_DELIVERY_ADDRESS', payload: defaultAddress });
    }
    if (defaultPayment) {
      dispatch({ type: 'SET_PAYMENT_METHOD', payload: defaultPayment });
    }
  }, []);

  // Save cart data to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify({
      items: state.items,
      totalItems: state.totalItems,
      totalAmount: state.totalAmount,
      deliveryAddress: state.deliveryAddress,
      paymentMethod: state.paymentMethod
    }));
  }, [state.items, state.totalItems, state.totalAmount, state.deliveryAddress, state.paymentMethod]);

  const addItem = (item: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const setDeliveryAddress = (address: Address) => {
    dispatch({ type: 'SET_DELIVERY_ADDRESS', payload: address });
  };

  const setPaymentMethod = (method: PaymentMethod) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', payload: method });
  };

  return (
    <CartContext.Provider value={{
      state,
      dispatch,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      setDeliveryAddress,
      setPaymentMethod
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
