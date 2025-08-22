import { createSlice } from '@reduxjs/toolkit';
import { getCart, addToCart } from '../services/cartService';
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    // addItem: (state, action) => {
    //   const existingItem = state.items.find(item => item.id === action.payload.id);
    //   if (existingItem) {
    //     existingItem.count += 1;
    //   } else {
    //     state.items.push({ ...action.payload, count: 1 });
    //   }
    // },
    removeItem: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
          state.items = state.items.filter(item => item.id !== action.payload.id);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
    removeQtyItem: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        if (existingItem.count > 1) {
          existingItem.count -= 1;
        } else {
          state.items = state.items.filter(item => item.id !== action.payload.id);
        }
      }
    },
    changeQtyItem: (state, action) => {
      const { id, count } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      if (existingItem) {
        if (count > 0) {
          existingItem.count = count;
        // } else {
        //   state.items = state.items.filter(item => item.id !== id);
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload || [];
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.loading = false;
        const item = action.payload;
        console.log("Item added to cart:", item);

        if (item.isExist) {
          console.log("list item before adding:", state.items.map(i => i));

          const existingItem = state.items.find(i => i.id === item.id);
          // const test = state.items.map(i => {
          //   console.log("test item:", "id:", i.id, "item id:", item.id);
          //   return i;
          // });
          console.log("Existing item in cart:", existingItem);

          existingItem.count = item.count;
        }
        else {

          state.items.push({ ...item.productInfo, id: item.id, productId: item.productId, count: item.count});

        }
        console.log("Cart after adding item:", state.items.length);

      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },

});

export const { addItem, removeItem, clearCart, removeQtyItem, changeQtyItem } = cartSlice.actions;
export default cartSlice.reducer;