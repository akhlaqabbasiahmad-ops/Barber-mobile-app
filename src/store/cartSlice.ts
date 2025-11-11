import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Service } from '../types';

interface CartState {
  items: CartItem[];
  itemCount: number;
  total: number;
  tax: number;
  grandTotal: number;
}

const initialState: CartState = {
  items: [],
  itemCount: 0,
  total: 0,
  tax: 0,
  grandTotal: 0,
};

const calculateTotals = (items: CartItem[]) => {
  const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const total = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
  const tax = total * 0.1; // 10% tax
  const grandTotal = total + tax;

  return { itemCount, total, tax, grandTotal };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ service: Service; quantity: number; specialInstructions?: string }>) => {
      const { service, quantity, specialInstructions } = action.payload;
      const existingItemIndex = state.items.findIndex(item => item.id === service.id);

      if (existingItemIndex >= 0) {
        // Update existing item
        state.items[existingItemIndex].quantity += quantity;
        state.items[existingItemIndex].totalPrice = state.items[existingItemIndex].quantity * (service.price || 0);
        if (specialInstructions) {
          state.items[existingItemIndex].specialInstructions = specialInstructions;
        }
      } else {
        // Add new item
        const newItem: CartItem = {
          ...service,
          quantity,
          totalPrice: quantity * (service.price || 0),
          specialInstructions,
        };
        state.items.push(newItem);
      }

      // Recalculate totals
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      
      // Recalculate totals
      const totals = calculateTotals(state.items);
      Object.assign(state, totals);
    },
    updateQuantity: (state, action: PayloadAction<{ itemId: string; quantity: number }>) => {
      const { itemId, quantity } = action.payload;
      const itemIndex = state.items.findIndex(item => item.id === itemId);

      if (itemIndex >= 0) {
        if (quantity <= 0) {
          // Remove item if quantity is 0 or less
          state.items.splice(itemIndex, 1);
        } else {
          // Update quantity and total price
          state.items[itemIndex].quantity = quantity;
          state.items[itemIndex].totalPrice = quantity * state.items[itemIndex].price;
        }

        // Recalculate totals
        const totals = calculateTotals(state.items);
        Object.assign(state, totals);
      }
    },
    updateSpecialInstructions: (state, action: PayloadAction<{ itemId: string; instructions: string }>) => {
      const { itemId, instructions } = action.payload;
      const itemIndex = state.items.findIndex(item => item.id === itemId);

      if (itemIndex >= 0) {
        state.items[itemIndex].specialInstructions = instructions;
      }
    },
    clearCart: (state) => {
      return initialState;
    },
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  updateSpecialInstructions,
  clearCart 
} = cartSlice.actions;

export default cartSlice.reducer;