import React, { useState } from 'react';
import { useEffect } from 'react';
import { CreditCard, Plus, Edit, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PaymentMethod } from '../types';
import { useNotification } from '../hooks/useNotification';

const PaymentMethodsPage: React.FC = () => {
  const { state, dispatch } = useApp();
  const { showSuccess } = useNotification();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [paymentForm, setPaymentForm] = useState<Omit<PaymentMethod, 'id'>>({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cardType: 'visa',
    isDefault: false
  });
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPayment, setEditingPayment] = useState<PaymentMethod | null>(null);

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
      showSuccess('Payment method updated successfully!');
    } else {
      dispatch({ type: 'ADD_PAYMENT_METHOD', payload: newPaymentMethod });
      showSuccess('Payment method added successfully!');
    }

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

  const handleDeletePaymentMethod = (methodId: string) => {
    dispatch({ type: 'DELETE_PAYMENT_METHOD', payload: methodId });
    showSuccess('Payment method deleted successfully');
  };

  const handleSetDefaultPaymentMethod = (methodId: string) => {
    dispatch({ type: 'SET_DEFAULT_PAYMENT_METHOD', payload: methodId });
    showSuccess('Default payment method updated');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-black text-white p-6">
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div className="flex items-center">
                <CreditCard className="w-8 h-8 mr-3" />
                <h1 className="text-2xl font-bold">Payment Methods</h1>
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
            {state.user?.paymentMethods.length === 0 ? (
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
                {state.user?.paymentMethods.map(method => (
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

export default PaymentMethodsPage;