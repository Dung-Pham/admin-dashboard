import { createSlice } from '@reduxjs/toolkit';

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    metrics: {
      totalRevenue: '$0.00',
      totalOrders: 0,
      totalCustomers: 0,
      last7DaysItems: 0,
      last7DaysRevenue: '$0.00',
      revenueChange: '0% (up)',
      ordersChange: '0% (up)',
    },
    ordersOverTime: {},
    recentTransactions: [],
    topProducts: [],
    loading: false,
    error: null,
    selectedTimeFrame: 'Last 12 Hours',
  },
  reducers: {
    setSelectedTimeFrame: (state, action) => {
      state.selectedTimeFrame = action.payload || 'Last 12 Hours';
    },
    setMetrics: (state, action) => {
      state.loading = false;
      state.metrics = action.payload;
    },
    setOrdersOverTime: (state, action) => {
      state.loading = false;
      state.ordersOverTime = action.payload;
    },
    setRecentTransactions: (state, action) => {
      state.loading = false;
      state.recentTransactions = action.payload;
    },
    setTopProducts: (state, action) => {
      state.loading = false;
      state.topProducts = action.payload;
    },
    setError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { setSelectedTimeFrame, setMetrics, setOrdersOverTime, setRecentTransactions, setTopProducts, setError } = dashboardSlice.actions;
export default dashboardSlice.reducer;