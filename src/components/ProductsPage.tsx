import React, { useState } from 'react';
import { useEffect } from 'react';
import { ShoppingCart, Expand, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { useNotification } from '../hooks/useNotification';

const ProductsPage: React.FC = () => {
  const { state, dispatch } = useApp();
  const { showSuccess, showError } = useNotification();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedSizes, setSelectedSizes] = useState<{ [productId: string]: string }>({});
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showImageCarousel, setShowImageCarousel] = useState(false);
  const [carouselProduct, setCarouselProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['all', 'Running', 'Lifestyle', 'Formal', 'Athletic', 'Casual', 'Outdoor'];

  const filteredProducts = filterCategory === 'all' 
    ? state.products 
    : state.products.filter(product => product.category === filterCategory);

  const addToCart = (product: Product) => {
    const size = selectedSizes[product.id];
    if (!size) {
      showError('Please select a size');
      return;
    }
    dispatch({ type: 'ADD_TO_CART', payload: { product, size } });
    showSuccess(`${product.name} (Size ${size}) added to cart!`);
    // Clear the selected size after adding to cart
    setSelectedSizes(prev => ({ ...prev, [product.id]: '' }));
  };

  const handleSizeChange = (productId: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
  };

  const openImageCarousel = (product: Product) => {
    setCarouselProduct(product);
    setCurrentImageIndex(0);
    setShowImageCarousel(true);
  };

  const closeImageCarousel = () => {
    setShowImageCarousel(false);
    setCarouselProduct(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (carouselProduct) {
      setCurrentImageIndex((prev) => 
        prev === carouselProduct.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (carouselProduct) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? carouselProduct.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h1>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  filterCategory === category
                    ? 'bg-black text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category === 'all' ? 'All Products' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <button
                  onClick={() => openImageCarousel(product)}
                  className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all duration-200 z-10"
                >
                  <Expand className="w-4 h-4" />
                </button>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                  <span className="text-sm text-gray-500">by {product.brand}</span>
                </div>
                
                {/* Size Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Size:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {product.sizes.map(size => (
                      <label
                        key={size}
                        className={`flex items-center justify-center py-2 px-3 rounded-lg border cursor-pointer transition-colors duration-200 text-sm ${
                          selectedSizes[product.id] === size
                            ? 'border-black bg-black text-white'
                            : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`size-${product.id}`}
                          value={size}
                          checked={selectedSizes[product.id] === size}
                          onChange={() => handleSizeChange(product.id, size)}
                          className="sr-only"
                        />
                        <span className="font-medium">{size}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>


        {/* Image Carousel Modal */}
        {showImageCarousel && carouselProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center p-4 z-50">
            <div className="relative max-w-4xl w-full">
              <button
                onClick={closeImageCarousel}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X className="w-8 h-8" />
              </button>
              
              <div className="relative">
                <img
                  src={carouselProduct.images[currentImageIndex]}
                  alt={`${carouselProduct.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
                
                {carouselProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full hover:bg-opacity-70 transition-all duration-200"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>
              
              <div className="mt-4 text-center">
                <h3 className="text-white text-xl font-semibold mb-2">{carouselProduct.name}</h3>
                <div className="flex justify-center space-x-2">
                  {carouselProduct.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                        index === currentImageIndex ? 'bg-white' : 'bg-gray-500'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-sm mt-2">
                  {currentImageIndex + 1} of {carouselProduct.images.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;