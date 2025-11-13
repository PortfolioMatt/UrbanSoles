import React, { useState } from 'react';
import { useEffect } from 'react';
import { CreditCard, Lock, CheckCircle, MapPin, Home, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaymentInfo, Address, PaymentMethod } from '../types';
import { useNotification } from '../hooks/useNotification';

const CheckoutPage: React.FC = () => {
  const { state, dispatch } = useApp();
  const { showError } = useNotification();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    state.user?.addresses.find(addr => addr.isDefault) || null
  );
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(
    state.user?.paymentMethods.find(method => method.isDefault) || null
  );
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('delivery');
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentInfo(prev => ({
      ...prev,
      [name]: value
    }));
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
    setPaymentInfo(prev => ({
      ...prev,
      cardNumber: formatted
    }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setPaymentInfo(prev => ({
      ...prev,
      expiryDate: formatted
    }));
  };

  const getTotalPrice = () => {
    return state.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
  };

  const processPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (deliveryMethod === 'delivery' && !selectedAddress) {
      showError('Please select a shipping address');
      return;
    }
    
    // Check payment method selection
    if (state.user?.paymentMethods && state.user.paymentMethods.length > 0) {
      if (!selectedPaymentMethod) {
        showError('Please select a payment method');
        return;
      }
    } else {
      if (!paymentInfo.cardNumber || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.cardholderName) {
        showError('Please fill in all payment information');
        return;
      }
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setOrderCompleted(true);
      dispatch({ 
        type: 'CREATE_ORDER', 
        payload: { 
          deliveryMethod,
          deliveryAddress: deliveryMethod === 'delivery' ? selectedAddress : undefined
        }
      });
    }, 3000);
  };

  if (!state.user) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Please Create a Profile</h2>
            <p className="text-gray-600 mb-6">
              You need to create a profile with at least one address to proceed with checkout.
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'profile' })}
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Create Profile
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state.user.addresses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No Addresses Found</h2>
            <p className="text-gray-600 mb-6">
              You need to add at least one address to proceed with checkout.
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'profile' })}
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Add Address
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (orderCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Completed!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for your purchase. Your order has been successfully processed and you will receive a confirmation email shortly.
            </p>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'home' })}
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Delivery Method Selection */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Truck className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-semibold">Delivery Method</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                  deliveryMethod === 'pickup'
                    ? 'border-black bg-gray-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onClick={() => setDeliveryMethod('pickup')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                    className="mr-3"
                  />
                  <Home className="w-5 h-5 mr-2" />
                  <div>
                    <h3 className="font-semibold">Store Pickup</h3>
                    <p className="text-sm text-gray-600">Free - Ready in 2-3 days</p>
                  </div>
                </div>
              </div>
              
              <div
                className={`border rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                  deliveryMethod === 'delivery'
                    ? 'border-black bg-gray-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onClick={() => setDeliveryMethod('delivery')}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    checked={deliveryMethod === 'delivery'}
                    onChange={() => setDeliveryMethod('delivery')}
                    className="mr-3"
                  />
                  <Truck className="w-5 h-5 mr-2" />
                  <div>
                    <h3 className="font-semibold">Home Delivery</h3>
                    <p className="text-sm text-gray-600">Free - 3-5 business days</p>
                  </div>
                </div>
              </div>
            </div>
            
            {deliveryMethod === 'delivery' && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Shipping Address</h3>
                <div className="space-y-3">
                  {state.user.addresses.map(address => (
                    <div
                      key={address.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                        selectedAddress?.id === address.id
                          ? 'border-black bg-gray-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      onClick={() => setSelectedAddress(address)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <input
                              type="radio"
                              checked={selectedAddress?.id === address.id}
                              onChange={() => setSelectedAddress(address)}
                              className="mr-2"
                            />
                            <h3 className="font-semibold">{address.label}</h3>
                            {address.isDefault && (
                              <span className="ml-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 ml-6">
                            {address.street}<br />
                            {address.city}, {address.state} {address.zipCode}<br />
                            {address.country}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button
                  onClick={() => dispatch({ type: 'SET_PAGE', payload: 'profile' })}
                  className="mt-4 w-full text-center text-black hover:underline text-sm"
                >
                  + Add New Address
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {state.cart.map(item => (
                <div key={`${item.product.id}-${item.size}`} className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-sm">{item.product.name}</h3>
                    <p className="text-xs text-gray-600">Size: {item.size} | Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Items ({getTotalItems()}):</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          {/* Payment Form */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <CreditCard className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-semibold">Payment Information</h2>
              <Lock className="w-4 h-4 ml-2 text-gray-400" />
            </div>
            
            {state.user?.paymentMethods && state.user.paymentMethods.length > 0 ? (
              /* Saved Payment Methods */
              <form onSubmit={processPayment} className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Select Payment Method</h3>
                  <div className="space-y-3">
                    {state.user.paymentMethods.map(method => (
                      <div
                        key={method.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                          selectedPaymentMethod?.id === method.id
                            ? 'border-black bg-gray-50'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                        onClick={() => setSelectedPaymentMethod(method)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <input
                              type="radio"
                              checked={selectedPaymentMethod?.id === method.id}
                              onChange={() => setSelectedPaymentMethod(method)}
                              className="mr-3"
                            />
                            <div className={`w-8 h-6 rounded mr-3 flex items-center justify-center text-white text-xs font-bold ${
                              method.cardType === 'visa' ? 'bg-blue-600' : 'bg-red-600'
                            }`}>
                              {method.cardType.toUpperCase()}
                            </div>
                            <div>
                              <h4 className="font-semibold">**** **** **** {method.cardNumber}</h4>
                              <p className="text-sm text-gray-600">{method.cardholderName}</p>
                              <p className="text-sm text-gray-600">Expires: {method.expiryDate}</p>
                            </div>
                          </div>
                          {method.isDefault && (
                            <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'SET_PAGE', payload: 'profile' })}
                    className="mt-4 w-full text-center text-black hover:underline text-sm"
                  >
                    + Add New Payment Method
                  </button>
                </div>
                
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isProcessing || (deliveryMethod === 'delivery' && !selectedAddress) || !selectedPaymentMethod}
                    className={`w-full py-3 rounded-lg font-semibold text-white transition-colors duration-200 ${
                      isProcessing || (deliveryMethod === 'delivery' && !selectedAddress) || !selectedPaymentMethod
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-black hover:bg-gray-800'
                    }`}
                  >
                    {isProcessing ? 'Processing Payment...' : `Pay $${getTotalPrice().toFixed(2)}`}
                  </button>
                </div>
                
                <div className="text-center text-sm text-gray-500 mt-4">
                  <Lock className="w-4 h-4 inline mr-1" />
                  Your payment information is secure and encrypted
                </div>
              </form>
            ) : (
              /* New Payment Form */
              <form onSubmit={processPayment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    name="cardholderName"
                    value={paymentInfo.cardholderName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={paymentInfo.cardNumber}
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
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={paymentInfo.expiryDate}
                      onChange={handleExpiryChange}
                      required
                      maxLength={5}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="MM/YY"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={paymentInfo.cvv}
                      onChange={handleInputChange}
                      required
                      maxLength={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                      placeholder="123"
                    />
                  </div>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-800">
                    <strong>Tip:</strong> Save this payment method to your profile for faster checkout next time!
                  </p>
                </div>
                
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isProcessing || (deliveryMethod === 'delivery' && !selectedAddress)}
                    className={`w-full py-3 rounded-lg font-semibold text-white transition-colors duration-200 ${
                      isProcessing || (deliveryMethod === 'delivery' && !selectedAddress)
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-black hover:bg-gray-800'
                    }`}
                  >
                    {isProcessing ? 'Processing Payment...' : `Pay $${getTotalPrice().toFixed(2)}`}
                  </button>
                </div>
                
                <div className="text-center text-sm text-gray-500 mt-4">
                  <Lock className="w-4 h-4 inline mr-1" />
                  Your payment information is secure and encrypted
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;