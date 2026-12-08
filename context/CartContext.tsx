'use client';

import { createContext, useContext, useReducer, ReactNode, useEffect, useState } from 'react';
import { CartItem, Product, ProductVariant } from '@/lib/products';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  address: string;
  landmark?: string;
  notes?: string;
  items: Array<{
    productId: string;
    productName: string;
    variant?: string;
    size?: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  subtotal: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered';
  createdAt: string;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; variant?: ProductVariant; quantity?: number; size?: string } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; variant?: ProductVariant; size?: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; variant?: ProductVariant; size?: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] };

const CartContext = createContext<{
  state: CartState;
  addItem: (product: Product, variant?: ProductVariant, quantity?: number, size?: string) => void;
  removeItem: (productId: string, variant?: ProductVariant, size?: string) => void;
  updateQuantity: (productId: string, variant?: ProductVariant, size?: string, quantity?: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
  subtotal: number;
  placeOrder: (orderData: Omit<Order, 'id' | 'status' | 'createdAt' | 'items'> & { items: CartItem[] }) => void;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variant, quantity = 1, size } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.productId === product.id &&
          item.variant === variant &&
          item.selectedSize === size
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex].quantity += quantity;
        return { ...state, items: newItems, isOpen: true };
      }

      return {
        ...state,
        items: [...state.items, { productId: product.id, variant, quantity, selectedSize: size }],
        isOpen: true,
      };
    }

    case 'REMOVE_ITEM': {
      const { productId, variant, size } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(item.productId === productId && item.variant === variant && item.selectedSize === size)
        ),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, variant, size, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              !(item.productId === productId && item.variant === variant && item.selectedSize === size)
          ),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === productId && item.variant === variant && item.selectedSize === size
            ? { ...item, quantity }
            : item
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    case 'OPEN_CART':
      return { ...state, isOpen: true };

    case 'CLOSE_CART':
      return { ...state, isOpen: false };

    case 'HYDRATE':
      return { ...state, items: action.payload };

    default:
      return state;
  }
}

function loadOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('911-stores-orders');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('911-stores-orders', JSON.stringify(orders));
}

function loadUsers(): Array<{id: string; name: string; email: string; phone: string; orders: number; totalSpent: number; joined: string}> {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('911-stores-users');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: Array<{id: string; name: string; email: string; phone: string; orders: number; totalSpent: number; joined: string}>) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('911-stores-users', JSON.stringify(users));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      const stored = localStorage.getItem('911-stores-cart');
      if (stored) {
        dispatch({ type: 'HYDRATE', payload: JSON.parse(stored) });
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('911-stores-cart', JSON.stringify(state.items));
    }
  }, [state.items, hydrated]);

  const addItem = (product: Product, variant?: ProductVariant, quantity?: number, size?: string) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, variant, quantity, size } });
  };

  const removeItem = (productId: string, variant?: ProductVariant, size?: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, variant, size } });
  };

  const updateQuantity = (productId: string, variant?: ProductVariant, size?: string, quantity: number = 1) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, variant, size, quantity } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });
  const openCart = () => dispatch({ type: 'OPEN_CART' });
  const closeCart = () => dispatch({ type: 'CLOSE_CART' });

  const placeOrder = (orderData: Omit<Order, 'id' | 'status' | 'createdAt' | 'items'> & { items: CartItem[] }) => {
    const orders = loadOrders();
    const users = loadUsers();

    const orderItems = orderData.items.map(item => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      let price = 0;
      if (product.variants && item.variant) {
        price = product.variants[item.variant]?.price || 0;
      } else {
        price = product.basePrice || 0;
      }
      return {
        productId: item.productId,
        productName: product.name,
        variant: item.variant ?? undefined,
        size: item.selectedSize ?? undefined,
        quantity: item.quantity,
        price,
        total: price * item.quantity,
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: Order = {
      id: 'ORD-' + Date.now().toString(36).toUpperCase(),
      ...orderData,
      items: orderItems,
      status: 'Pending',
      createdAt: new Date().toISOString().split('T')[0],
    };

    orders.unshift(newOrder);
    saveOrders(orders);

    // Update or create user
    const existingUserIndex = users.findIndex(u => u.phone === orderData.customerPhone);
    const userData = {
      id: existingUserIndex >= 0 ? users[existingUserIndex].id : 'USR-' + Date.now().toString(36).toUpperCase(),
      name: orderData.customerName,
      email: orderData.customerEmail || '',
      phone: orderData.customerPhone,
      orders: (existingUserIndex >= 0 ? users[existingUserIndex].orders : 0) + 1,
      totalSpent: (existingUserIndex >= 0 ? users[existingUserIndex].totalSpent : 0) + orderData.subtotal,
      joined: existingUserIndex >= 0 ? users[existingUserIndex].joined : new Date().toISOString().split('T')[0],
    };

    if (existingUserIndex >= 0) {
      users[existingUserIndex] = userData;
    } else {
      users.push(userData);
    }
    saveUsers(users);

    clearCart();
  };

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = state.items.reduce((sum, item) => {
    const product = productMap.get(item.productId);
    if (!product) return sum;
    let price = 0;
    if (product.variants && item.variant) {
      price = product.variants[item.variant]?.price || 0;
    } else {
      price = product.basePrice || 0;
    }
    return sum + price * item.quantity;
  }, 0);

  const value = {
    state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    itemCount,
    subtotal,
    placeOrder,
  };

  if (!hydrated) {
    return <CartContext.Provider value={{ ...value, itemCount: 0, subtotal: 0, placeOrder: () => {} }}>{children}</CartContext.Provider>;
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

const productMap = new Map<string, Product>();

export function registerProduct(product: Product) {
  productMap.set(product.id, product);
}

export function getOrders(): Order[] {
  return loadOrders();
}

export function getUsers(): Array<{id: string; name: string; email: string; phone: string; orders: number; totalSpent: number; joined: string}> {
  return loadUsers();
}