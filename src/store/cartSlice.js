// ПОЛНОСТЬЮ ОТЛАЖЕННЫЕ И БРОНЕБОЙНЫЕ РЕДЬЮСЕРЫ ДЛЯ ТВОЕГО ФАЙЛА: cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. РОБОТ ДОБАВЛЕНИЯ: Принимает точное количество, которое прилетело сверху!
    addToCart: (state, action) => {
      const product = action.payload;
      const exists = state.items.find(item => item.id === product.id);

      if (exists) {
        // Если товар уже есть, прибавляем ровно то число, которое накликали на главной!
        exists.quantity += product.quantity || 1;
      } else {
        // Если товар новый, пушим его целиком со всем его количеством!
        state.items.push(product);
      }
    },

    // 2. КНОПКА ПЛЮС В КОРЗИНЕ: Чётко увеличивает количество на 1
    incrementQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity += 1;
      }
    },

    // 3. КНОПКА МИНУС В КОРЗИНЕ: Уменьшает на 1, но не ниже единицы
    decrementQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        }
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
