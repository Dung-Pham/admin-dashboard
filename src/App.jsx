import React from 'react';
import { Provider } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import { Headers } from './components/layoutCom.jsx';
import Cart from './components/Cart';
import HomePage from './pages/homePage.jsx';
import LoginPage from './pages/loginPage.jsx';
import DashboardPage from './pages/dashboardPage.jsx';
import {useSelector} from 'react-redux';
import { Navigate } from 'react-router-dom';
import { PublicLayout } from './layouts/publicLayout.jsx';
import { pushProductInfo, pushCategories } from './services/pushProductInfo.js';
import { DashboardLayout } from './layouts/dashboardLayout.jsx';
import CategoriesPage from './pages/admin/categoriesPage'
import CategoryDetail from './pages/admin/categoryDetail.jsx';
import ProductsPage from './pages/admin/productsPage.jsx';
import ProductDetailPage from './pages/admin/productDetailPage.jsx';
import OrdersPage from './pages/admin/OrdersPage.jsx';
// import {initializeDatabase} from '../src/services/gendata'
const ProtectedRoute = ({ isAuthenticated, role, children }) => {
    return isAuthenticated && role === 1 ? children : <Navigate to="/login" />;
};
const App = () => {
    // pushProductInfo(); // Ensure this function is called to push initial product data
    // initializeDatabase()
    const {isAuthenticated, role} = useSelector((state) => state.auth);
    return (
        <div>
            <Routes>
                <Route element = {<PublicLayout/>}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/cart" element={<Cart />} />
                </Route>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={
                    <ProtectedRoute isAuthenticated={isAuthenticated} role={role}>
                        <DashboardLayout/>
                    </ProtectedRoute>
                    }
                >
                    <Route index element={<DashboardPage />} />  {/* Truy cập /dashboard thì render DashboardPage */}
                    <Route path="categories" element={<CategoriesPage />}/>
                    <Route path="categories/:id" element={<CategoryDetail/>}/>
                    <Route path="products" element={<ProductsPage />}/>
                    <Route path="products/:id" element={<ProductDetailPage />}/>
                    <Route path="products/add" element={<ProductDetailPage />} />
                    <Route path="orders" element={<OrdersPage />}/>
                </Route>
            </Routes>
        </div>
    );
};

export default App;