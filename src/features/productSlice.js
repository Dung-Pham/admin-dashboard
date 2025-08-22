// src/features/productsSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { getAllProducts, getProductById, removeProduct, saveProductInfo, createProduct } from '../services/productService';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    loading: false,
    error: null,
    detailProduct: null,
  },
  reducers: {
    resetDetailProduct(state) {
      state.detailProduct = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(getProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.detailProduct = action.payload;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })



      .addCase(removeProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(saveProductInfo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveProductInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.detailProduct = action.payload;
      })
      .addCase(saveProductInfo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.detailProduct = action.payload;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { resetDetailProduct } = productsSlice.actions;

export default productsSlice.reducer;
