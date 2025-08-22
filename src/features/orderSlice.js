import { createSlice } from '@reduxjs/toolkit';
import { getAllOrders, updateOrderField } from "../services/adminServices/orderService";

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    listOrder: [],
    loading: false,
    error: null,
    detailOrder: null,
  },
  reducers: {
    // resetDetailProduct(state) {
    //   state.detailOrder = null;
    //   state.loading = false;
    //   state.error = null;
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.listOrder = action.payload;
      })
      .addCase(getAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update single field
      .addCase(updateOrderField.fulfilled, (state, action) => {
        const updatedOrder = action.payload;
        const index = state.listOrder.findIndex((order) => order.id === updatedOrder.id);
        if (index !== -1) {
          state.listOrder[index] = { ...state.listOrder[index], ...updatedOrder };
        }
      })
      .addCase(updateOrderField.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default ordersSlice.reducer;