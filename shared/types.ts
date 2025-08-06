export interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
  serviceType: 'food' | 'grocery' | 'vegetables' | 'pickup' | 'subscription';
  variants?: {
    size?: string;
    weight?: string;
    customizations?: string[];
  };
  restaurantId?: string;
  restaurantName?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  cuisine: string[];
  isOpen: boolean;
  distance: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
  unit?: string;
  weight?: string;
  rating?: number;
  discount?: number;
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  name: string;
  address: string;
  landmark?: string;
  phone: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'upi' | 'card' | 'wallet' | 'cod';
  name: string;
  details: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  finalAmount: number;
  status: 'placed' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
  orderDate: Date;
  estimatedDelivery: Date;
  serviceType: string;
}

export interface PickupRequest {
  id: string;
  pickupAddress: Address;
  deliveryAddress: Address;
  packageDetails: {
    weight: string;
    dimensions: string;
    description: string;
    value: number;
  };
  urgency: 'standard' | 'express' | 'same_day';
  price: number;
  status: 'pending' | 'pickup_scheduled' | 'picked_up' | 'in_transit' | 'delivered';
}

export interface Subscription {
  id: string;
  name: string;
  description: string;
  items: CartItem[];
  frequency: 'daily' | 'weekly' | 'monthly';
  nextDelivery: Date;
  price: number;
  status: 'active' | 'paused' | 'cancelled';
  deliveryAddress: Address;
}
