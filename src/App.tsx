import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navigation from './components/Navigation';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';
import CheckoutPage from './components/CheckoutPage';
import OrdersPage from './components/OrdersPage';
import NotificationSystem from './components/NotificationSystem';
import UserInfoPage from './components/UserInfoPage';
import AddressesPage from './components/AddressesPage';
import PaymentMethodsPage from './components/PaymentMethodsPage';

const AppContent: React.FC = () => {
  const { state } = useApp();

  if (!state.isAuthenticated) {
    return (
      <>
        <AuthPage />
        <NotificationSystem />
      </>
    );
  }

  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'cart':
        return <CartPage />;
      case 'profile':
        return <ProfilePage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'orders':
        return <OrdersPage />;
      case 'userinfo':
        return <UserInfoPage />;
      case 'addresses':
        return <AddressesPage />;
      case 'payments':
        return <PaymentMethodsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      {renderCurrentPage()}
      <NotificationSystem />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;