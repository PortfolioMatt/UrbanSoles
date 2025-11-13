import React from 'react';
import { useEffect } from 'react';
import { Package, MapPin, Clock, CheckCircle, Truck, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Order } from '../types';

const OrdersPage: React.FC = () => {
  const { state, dispatch } = useApp();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const userOrders = state.orders.filter(order => order.userId === state.user?.id);

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'ready_for_pickup':
        return <Package className="w-5 h-5 text-blue-500" />;
      case 'on_the_way':
        return <Truck className="w-5 h-5 text-purple-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return 'Preparing';
      case 'ready_for_pickup':
        return 'Ready for Pickup';
      case 'on_the_way':
        return 'On the Way';
      case 'completed':
        return 'Completed';
      default:
        return 'Unknown';
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'ready_for_pickup':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'on_the_way':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (userOrders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">You don't have any orders yet</p>
            <p className="text-gray-500 mb-6">When you make your first purchase, it will appear here</p>
            <button
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'products' })}
              className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
            >
              Explore Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>
        
        <div className="space-y-6">
          {userOrders.map(order => (
            <div key={order.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 p-6 border-b">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Order #{order.id.slice(-8).toUpperCase()}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Placed on {formatDate(order.orderDate)}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className={`flex items-center px-3 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="ml-2 text-sm font-medium">
                        {getStatusText(order.status)}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Products */}
                  <div className="lg:col-span-2 order-1 lg:order-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Products</h4>
                    <div className="space-y-4">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 p-4 bg-gray-50 rounded-lg">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0 mx-auto sm:mx-0"
                          />
                          <div className="flex-1 text-center sm:text-left">
                            <h5 className="font-semibold text-gray-900">{item.product.name}</h5>
                            <div className="flex flex-col sm:flex-row sm:space-x-4 text-sm text-gray-600 mt-1">
                              <p>Size: {item.size}</p>
                              <p>Quantity: {item.quantity}</p>
                            </div>
                          </div>
                          <div className="text-center sm:text-right flex-shrink-0">
                            <p className="font-semibold text-gray-900 text-lg">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-600">
                              ${item.price.toFixed(2)} each
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="order-2 lg:order-2">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Delivery</h4>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center mb-3">
                        {order.deliveryMethod === 'pickup' ? (
                          <Home className="w-5 h-5 text-gray-600 mr-2" />
                        ) : (
                          <Truck className="w-5 h-5 text-gray-600 mr-2" />
                        )}
                        <span className="font-medium text-gray-900">
                          {order.deliveryMethod === 'pickup' ? 'Store Pickup' : 'Home Delivery'}
                        </span>
                      </div>
                      
                      {order.deliveryMethod === 'pickup' ? (
                        <div className="text-sm text-gray-600">
                          <p className="font-medium mb-1">Urban Sole Store</p>
                          <div className="space-y-1">
                            <p>123 Broadway</p>
                            <p>New York, NY 10001, USA</p>
                            <p className="mt-2 pt-2 border-t border-gray-200">Hours: Mon-Sat 10:00-20:00</p>
                          </div>
                        </div>
                      ) : (
                        order.deliveryAddress && (
                          <div className="text-sm text-gray-600">
                            <p className="font-medium mb-1">{order.deliveryAddress.label}</p>
                            <div className="space-y-1">
                              <p>{order.deliveryAddress.street}</p>
                              {order.deliveryAddress.apartment && <p>{order.deliveryAddress.apartment}</p>}
                              <p>{order.deliveryAddress.city}, {order.deliveryAddress.state}</p>
                              <p>{order.deliveryAddress.zipCode}, {order.deliveryAddress.country}</p>
                            </div>
                          </div>
                        )
                      )}
                      
                      {order.estimatedDate && order.status !== 'completed' && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-sm text-gray-600">
                            <Clock className="w-4 h-4 inline mr-1" />
                            Estimated: {formatDate(order.estimatedDate)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;