import { createSlice } from '@reduxjs/toolkit';
import { getAllCategories, updateCategory, addCategory,getProductsOfCateogry } from '../services/adminServices/categoryService';
const categorySlice = createSlice({
  name: 'categories',
  initialState : {
    categoryList: [],
    loading: false,
    error: null,
    selectedCategory: null,
    productListOfSelectedCategory : [],
  },
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload || {};
      console.log("category is selected:", action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryList = action.payload || [];
      })
      .addCase(getAllCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryList = action.payload || [];
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(addCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryList = action.payload || [];
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      // .addCase(getAllCategories.pending, (state) => {
      //   state.loading = true;
      //   state.error = null;
      // })
      // .addCase(getAllCategories.fulfilled, (state, action) => {
      //   state.loading = false;
      //   state.categoryList = action.payload || [];
      // })
      // .addCase(getAllCategories.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })


      .addCase(getProductsOfCateogry.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductsOfCateogry.fulfilled, (state, action) => {
        state.loading = false;
        state.productListOfSelectedCategory = action.payload || [];
      })
      .addCase(getProductsOfCateogry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  }

})

export const {setSelectedCategory} = categorySlice.actions;
export default categorySlice.reducer;
