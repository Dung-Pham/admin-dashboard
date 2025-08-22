import { configureStore } from '@reduxjs/toolkit';
import cartSlice from '../features/cartSlice';
import productsSlice from '../features/productSlice';
import authSlice from '../features/authSlice';
import categorySlice from '../features/categorySlice'
import ordersSlice from '../features/orderSlice'
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import dashboardSlice from '../features/dashboardSlice';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import { combineReducers } from 'redux'

const rootReducer = combineReducers({
  cart: cartSlice,
  products: productsSlice,
  categories: categorySlice,
  auth: authSlice,
  orders: ordersSlice,
  dashboard: dashboardSlice,
});

const persistConfig = {
  key: 'root',
 storage: storage,
 stateReconciler: autoMergeLevel2 // Xem thêm tại mục "Quá trình merge".
};

const persistedReducer = persistReducer(persistConfig, rootReducer);


export const store = configureStore({
  reducer: persistedReducer,
})

export const persistor = persistStore(store)
