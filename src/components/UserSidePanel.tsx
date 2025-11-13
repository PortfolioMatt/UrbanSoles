import React from 'react';
import { User, CreditCard, MapPin, LogOut, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNotification } from '../hooks/useNotification';

interface UserSidePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserSidePanel: React.FC<UserSidePanelProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useApp();
  const { showInfo } = useNotification();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    showInfo('You have been logged out successfully');
    onClose();
  };

  const handleNavigation = (page: 'profile') => {
    dispatch({ type: 'SET_PAGE', payload: page });
    onClose();
  };

  const handleNavigationToUserInfo = () => {
    dispatch({ type: 'SET_PAGE', payload: 'userinfo' });
    onClose();
  };

  const handleNavigationToAddresses = () => {
    dispatch({ type: 'SET_PAGE', payload: 'addresses' });
    onClose();
  };

  const handleNavigationToPayments = () => {
    dispatch({ type: 'SET_PAGE', payload: 'payments' });
    onClose();
  };

  const menuItems = [
    {
      icon: User,
      label: 'User Information',
      onClick: handleNavigationToUserInfo,
      description: 'Edit your personal details'
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      onClick: handleNavigationToPayments,
      description: 'Manage your payment cards'
    },
    {
      icon: MapPin,
      label: 'Registered Addresses',
      onClick: handleNavigationToAddresses,
      description: 'Manage your delivery addresses'
    }
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Side Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-black text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center mr-4">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">
                  {state.user ? `${state.user.firstName} ${state.user.lastName}` : 'User'}
                </h2>
                <p className="text-gray-300 text-sm">
                  {state.user?.email || 'user@example.com'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 py-6">
          <div className="space-y-2 px-4">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={item.onClick}
                className="w-full flex items-center p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-left group"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-gray-200 transition-colors duration-200">
                  <item.icon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.label}</h3>
                  <p className="text-sm text-gray-500">{item.description}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Logout Button at Bottom with large spacing */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
            <button
              onClick={handleLogout}
              className="w-full flex items-center p-4 rounded-lg hover:bg-red-50 transition-colors duration-200 text-left group"
            >
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-4 group-hover:bg-red-200 transition-colors duration-200">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-red-600">Logout</h3>
                <p className="text-sm text-red-400">Sign out of your account</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserSidePanel;