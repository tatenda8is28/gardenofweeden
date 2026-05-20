import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

// Public Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';

// Admin Portal
import AdminDash from './pages/admin/AdminDash';

// Global Context
import { CartProvider } from './context/CartContext';

// This wrapper handles the conditional UI
const AppContent = () => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-[#1a2c26] text-white flex flex-col">
      {/* Show Public Navbar ONLY if NOT on Admin pages */}
      {!isAdminPage && <Navbar />}
      
      {/* Show Cart Drawer ONLY if NOT on Admin pages */}
      {!isAdminPage && <CartDrawer />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          
          {/* The Admin Portal handles its own full-screen layout */}
          <Route path="/admin/*" element={<AdminDash />} />
        </Routes>
      </main>

      {/* Show Public Footer ONLY if NOT on Admin pages */}
      {!isAdminPage && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <Router>
        <AppContent />
      </Router>
    </CartProvider>
  );
}