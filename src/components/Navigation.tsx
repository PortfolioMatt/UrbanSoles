import React from 'react';
import { useState } from 'react';
import { ShoppingCart, User, Home, Package, LogOut, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';
import UserSidePanel from './UserSidePanel';

const Navigation: React.FC = () => {
  const { state, dispatch } = useApp();
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);

  const getCartItemsCount = () => {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      dispatch({ type: 'LOGOUT' });
    }
  };

  return (
    <nav className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'home' })}
              className="text-2xl font-bold hover:text-gray-300 transition-colors duration-200"
            >
              Urban Sole
            </button>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'home' })}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  state.currentPage === 'home'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'products' })}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  state.currentPage === 'products'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Store className="w-4 h-4 mr-2" />
                Products
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'orders' })}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  state.currentPage === 'orders'
                     ? 'bg-gray-900 text-white'
                     : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                 }`}
              >
                <Package className="w-4 h-4 mr-2" />
                Orders
              </button>
              <button
                onClick={() => dispatch({ type: 'SET_PAGE', payload: 'cart' })}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative ${
                  state.currentPage === 'cart'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Cart
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsUserPanelOpen(true)}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  state.currentPage === 'profile'
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                title="Profile"
              >
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'products' })}
              className="text-gray-300 hover:text-white"
            >
              <Store className="w-6 h-6" />
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'orders' })}
              className="text-gray-300 hover:text-white"
            >
              <Package className="w-6 h-6" />
            </button>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'cart' })}
              className="text-gray-300 hover:text-white relative"
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsUserPanelOpen(true)}
              className="text-gray-300 hover:text-white"
              title="Profile"
            >
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
            </button>
          </div>
        </div>
      </div>
      
      <UserSidePanel 
        isOpen={isUserPanelOpen} 
        onClose={() => setIsUserPanelOpen(false)} 
      />
    </nav>
  );
};

export default Navigation;