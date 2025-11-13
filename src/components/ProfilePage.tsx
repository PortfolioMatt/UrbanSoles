import React, { useState } from 'react';
import { useEffect } from 'react';
import { Save, User, Plus, Edit, Trash2, MapPin, LogOut, Key, CreditCard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { User as UserType, Address, PaymentMethod } from '../types';
import { useNotification } from '../hooks/useNotification';

const ProfilePage: React.FC = () => {
  const { state, dispatch } = useApp();
  const { showSuccess, showInfo } = useNotification();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState<UserType>(
    state.user || {
      id: '',
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phone: '',
      addresses: [],
      paymentMethods: []
    }
  );
  const [addressForm, setAddressForm] = useState<Omit<Address, 'id'>>({
    label: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    isDefault: false
  });
  const [paymentForm, setPaymentForm] = useState<Omit<PaymentMethod, 'id'>>({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cardType: 'visa',
    isDefault: false
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [editingPayment, setEditingPayment] = useState<PaymentMethod | null>(null);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    showInfo('You have been logged out successfully');
  };

  const handlePasswordReset = () => {
    showInfo('A password reset email has been sent to your email address. Please check your inbox and follow the instructions to change your password.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert('Please fill in all required fields (First Name, Last Name, Email)');
      return;
    }

    const userWithId = {
      ...formData,
      id: formData.id || Date.now().toString()
    };

    dispatch({ type: 'SET_USER', payload: userWithId });
    showSuccess('Profile saved successfully!');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddressFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setAddressForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handlePaymentFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setPaymentForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const detectCardType = (cardNumber: string): 'visa' | 'mastercard' => {
    const cleanNumber = cardNumber.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'visa';
    if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) return 'mastercard';
    return 'visa'; // default
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    const cardType = detectCardType(formatted);
    setPaymentForm(prev => ({
      ...prev,
      cardNumber: formatted,
      cardType
    }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentForm(prev => ({
      ...prev,
      expiryDate: formatted
    }));
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!addressForm.label || !addressForm.street || !addressForm.city) {
      return;
    }

    const newAddress: Address = {
      ...addressForm,
      id: Date.now().toString()
    };

    if (editingAddress) {
      dispatch({ type: 'UPDATE_ADDRESS', payload: { ...newAddress, id: editingAddress.id } });
    } else {
      dispatch({ type: 'ADD_ADDRESS', payload: newAddress });
    }

    // Update local form data
    const updatedAddresses = editingAddress
      ? formData.addresses.map(addr => addr.id === editingAddress.id ? { ...newAddress, id: editingAddress.id } : addr)
      : [...formData.addresses, newAddress];

    setFormData(prev => ({
      ...prev,
      addresses: updatedAddresses
    }));

    setShowAddressForm(false);
    setEditingAddress(null);
    setAddressForm({
      label: '',
      street: '',
      apartment: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      isDefault: false
    });
  };

  const handleAddPaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!paymentForm.cardholderName || !paymentForm.cardNumber || !paymentForm.expiryDate) {
      return;
    }

    // Store only last 4 digits for security
    const last4Digits = paymentForm.cardNumber.replace(/\s/g, '').slice(-4);
    const newPaymentMethod: PaymentMethod = {
      ...paymentForm,
      cardNumber: last4Digits,
      id: Date.now().toString()
    };

    if (editingPayment) {
      dispatch({ type: 'UPDATE_PAYMENT_METHOD', payload: { ...newPaymentMethod, id: editingPayment.id } });
    } else {
      dispatch({ type: 'ADD_PAYMENT_METHOD', payload: newPaymentMethod });
    }

    // Update local form data
    const updatedPaymentMethods = editingPayment
      ? formData.paymentMethods.map(method => method.id === editingPayment.id ? { ...newPaymentMethod, id: editingPayment.id } : method)
      : [...formData.paymentMethods, newPaymentMethod];

    setFormData(prev => ({
      ...prev,
      paymentMethods: updatedPaymentMethods
    }));

    setShowPaymentForm(false);
    setEditingPayment(null);
    setPaymentForm({
      cardholderName: '',
      cardNumber: '',
      expiryDate: '',
      cardType: 'visa',
      isDefault: false
    });
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressForm({
      label: address.label,
      street: address.street,
      apartment: address.apartment || '',
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
      isDefault: address.isDefault
    });
    setShowAddressForm(true);
  };

  const handleEditPaymentMethod = (method: PaymentMethod) => {
    setEditingPayment(method);
    setPaymentForm({
      cardholderName: method.cardholderName,
      cardNumber: `**** **** **** ${method.cardNumber}`,
      expiryDate: method.expiryDate,
      cardType: method.cardType,
      isDefault: method.isDefault
    });
    setShowPaymentForm(true);
  };

  const handleDeleteAddress = (addressId: string) => {
    dispatch({ type: 'DELETE_ADDRESS', payload: addressId });
    setFormData(prev => ({
      ...prev,
      addresses: prev.addresses.filter(addr => addr.id !== addressId)
    }));
    showSuccess('Address deleted successfully');
  };

  const handleDeletePaymentMethod = (methodId: string) => {
    dispatch({ type: 'DELETE_PAYMENT_METHOD', payload: methodId });
    setFormData(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.filter(method => method.id !== methodId)
    }));
    showSuccess('Payment method deleted successfully');
  };

  const handleSetDefaultAddress = (addressId: string) => {
    dispatch({ type: 'SET_DEFAULT_ADDRESS', payload: addressId });
    setFormData(prev => ({
      ...prev,
      addresses: prev.addresses.map(addr => ({
        ...addr,
        isDefault: addr.id === addressId
      }))
    }));
  };

  const handleSetDefaultPaymentMethod = (methodId: string) => {
    dispatch({ type: 'SET_DEFAULT_PAYMENT_METHOD', payload: methodId });
    setFormData(prev => ({
      ...prev,
      paymentMethods: prev.paymentMethods.map(method => ({
        ...method,
        isDefault: method.id === methodId
      }))
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-black text-white p-6">
            <div className="flex items-center">
              <User className="w-8 h-8 mr-3" />
              <h1 className="text-2xl font-bold">
                {state.user ? 'Update Profile' : 'Create Profile'}
              </h1>
              <div className="ml-auto flex flex-col sm:flex-row gap-2 sm:gap-3">
                <button
                  onClick={handlePasswordReset}
                  className="bg-yellow-400 text-black px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200 flex items-center justify-center text-sm sm:text-base"
                >
                  <Key className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Change Password</span>
                  <span className="sm:hidden">Password</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200 flex items-center justify-center text-sm sm:text-base"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Log Out</span>
                  <span className="sm:hidden">Logout</span>
                </button>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              />
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200 flex items-center"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Profile
              </button>
            </div>
          </form>
        </div>

        {/* Addresses Section */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-8">
          <div className="bg-black text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <MapPin className="w-8 h-8 mr-3" />
                <h2 className="text-2xl font-bold">My Addresses</h2>
              </div>
              <button
                onClick={() => setShowAddressForm(true)}
                className="bg-yellow-400 text-black px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200 flex items-center text-sm sm:text-base"
              >
                <Plus className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Add Address</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            {formData.addresses.length === 0 ? (
              <div className="text-center py-8">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No addresses added yet</p>
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="mt-4 bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
                >
                  Add Your First Address
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.addresses.map(address => (
                  <div
                    key={address.id}
                    className={`border rounded-lg p-4 ${
                      address.isDefault ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{address.label}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditAddress(address)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAddress(address.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {address.isDefault && (
                      <span className="inline-block bg-yellow-400 text-black text-xs px-2 py-1 rounded-full mb-2">
                        Default
                      </span>
                    )}
                    
                    <p className="text-gray-600 text-sm">
                      {address.street}<br />
                      {address.apartment && `${address.apartment}, `}
                      {address.city}, {address.state} {address.zipCode}<br />
                      {address.country}
                    </p>
                    
                    {!address.isDefault && (
                      <button
                        onClick={() => handleSetDefaultAddress(address.id)}
                        className="mt-2 text-sm text-black hover:underline"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Address Form Modal */}
        {showAddressForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">
                    {editingAddress ? 'Edit Address' : 'Add New Address'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowAddressForm(false);
                      setEditingAddress(null);
                      setAddressForm({
                        label: '',
                        street: '',
                        apartment: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        country: '',
                        isDefault: false
                      });
                    }}
                    className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleAddAddress} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Label *
                    </label>
                    <input
                      type="text"
                      name="label"
                      value={addressForm.label}
                      onChange={handleAddressFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Home, Work, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={addressForm.street}
                      onChange={handleAddressFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="123 Main St"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Apartment/Unit
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      value={addressForm.apartment}
                      onChange={handleAddressFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="Apt 4B"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={addressForm.city}
                        onChange={handleAddressFormChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="New York"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={addressForm.state}
                        onChange={handleAddressFormChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="NY"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={addressForm.zipCode}
                        onChange={handleAddressFormChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="10001"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={addressForm.country}
                        onChange={handleAddressFormChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="United States"
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={addressForm.isDefault}
                      onChange={handleAddressFormChange}
                      className="mr-2"
                    />
                    <label className="text-sm text-gray-700">
                      Set as default address
                    </label>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddressForm(false);
                        setEditingAddress(null);
                        setAddressForm({
                          label: '',
                          street: '',
                          apartment: '',
                          city: '',
                          state: '',
                          zipCode: '',
                          country: '',
                          isDefault: false
                        });
                      }}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                    >
                      {editingAddress ? 'Update Address' : 'Add Address'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Payment Methods Section */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mt-8">
          <div className="bg-black text-white p-6">
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div className="flex items-center">
                <CreditCard className="w-8 h-8 mr-3" />
                <h2 className="text-2xl font-bold">Payment Methods</h2>
              </div>
              <button
                onClick={() => setShowPaymentForm(true)}
                className="bg-yellow-400 text-black px-3 sm:px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors duration-200 flex items-center text-sm sm:text-base"
              >
                <Plus className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Add Payment Method</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            {formData.paymentMethods.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No payment methods added yet</p>
                <button
                  onClick={() => setShowPaymentForm(true)}
                  className="mt-4 bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
                >
                  Add Your First Payment Method
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.paymentMethods.map(method => (
                  <div
                    key={method.id}
                    className={`border rounded-lg p-4 ${
                      method.isDefault ? 'border-yellow-400 bg-yellow-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center">
                        <div className={`w-8 h-6 rounded mr-3 flex items-center justify-center text-white text-xs font-bold ${
                          method.cardType === 'visa' ? 'bg-blue-600' : 'bg-red-600'
                        }`}>
                          {method.cardType.toUpperCase()}
                        </div>
                        <h3 className="font-semibold">**** {method.cardNumber}</h3>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditPaymentMethod(method)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePaymentMethod(method.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    {method.isDefault && (
                      <span className="inline-block bg-yellow-400 text-black text-xs px-2 py-1 rounded-full mb-2">
                        Default
                      </span>
                    )}
                    
                    <p className="text-gray-600 text-sm">
                      {method.cardholderName}<br />
                      Expires: {method.expiryDate}
                    </p>
                    
                    {!method.isDefault && (
                      <button
                        onClick={() => handleSetDefaultPaymentMethod(method.id)}
                        className="mt-2 text-sm text-black hover:underline"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Payment Method Form Modal */}
        {showPaymentForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">
                    {editingPayment ? 'Edit Payment Method' : 'Add Payment Method'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowPaymentForm(false);
                      setEditingPayment(null);
                      setPaymentForm({
                        cardholderName: '',
                        cardNumber: '',
                        expiryDate: '',
                        cardType: 'visa',
                        isDefault: false
                      });
                    }}
                    className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleAddPaymentMethod} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      name="cardholderName"
                      value={paymentForm.cardholderName}
                      onChange={handlePaymentFormChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={handleCardNumberChange}
                      required
                      maxLength={19}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={paymentForm.expiryDate}
                        onChange={handleExpiryChange}
                        required
                        maxLength={5}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                        placeholder="MM/YY"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Type
                      </label>
                      <select
                        name="cardType"
                        value={paymentForm.cardType}
                        onChange={handlePaymentFormChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      >
                        <option value="visa">Visa</option>
                        <option value="mastercard">Mastercard</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={paymentForm.isDefault}
                      onChange={handlePaymentFormChange}
                      className="mr-2"
                    />
                    <label className="text-sm text-gray-700">
                      Set as default payment method
                    </label>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowPaymentForm(false);
                        setEditingPayment(null);
                        setPaymentForm({
                          cardholderName: '',
                          cardNumber: '',
                          expiryDate: '',
                          cardType: 'visa',
                          isDefault: false
                        });
                      }}
                      className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                    >
                      {editingPayment ? 'Update Payment Method' : 'Add Payment Method'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;