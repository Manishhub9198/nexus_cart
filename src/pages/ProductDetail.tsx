import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw, ChevronLeft } from 'lucide-react';
import { formatCurrency, cn } from '../utils/cn';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { motion } from 'motion/react';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const product = MOCK_PRODUCTS.find((p) => p.id === id);
  const isLiked = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl font-black text-gray-900">Product not found</h2>
        <button onClick={() => navigate('/')} className="mt-6 text-indigo-600 font-bold hover:underline">Back to Home</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16 sm:py-24">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-3 text-gray-500 hover:text-indigo-600 transition-all mb-12 font-bold text-sm group"
      >
        <div className="p-2 bg-white rounded-xl border border-gray-100 group-hover:border-indigo-100 shadow-sm">
          <ChevronLeft className="h-5 w-5" />
        </div>
        <span>Back to results</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="aspect-square rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm p-4">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-[2rem]" />
          </div>
          <div className="grid grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-white border border-gray-100 cursor-pointer hover:border-indigo-500 transition-all shadow-sm p-2">
                <img src={`https://picsum.photos/seed/${product.id}${i}/400/400`} alt="" className="w-full h-full object-cover rounded-xl" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-10">
            <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-[0.2em] mb-6">
              {product.category}
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-6 leading-[1.1]">{product.name}</h1>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-black text-lg text-gray-900">{product.rating}</span>
                <span className="text-gray-400 font-medium">({product.reviewsCount} Reviews)</span>
              </div>
              <div className="h-6 w-px bg-gray-200" />
              <span className="text-emerald-600 font-black text-sm uppercase tracking-wider">In Stock ({product.stock})</span>
            </div>
          </div>

          <div className="mb-12">
            <div className="flex items-baseline space-x-4">
              <span className="text-5xl font-black text-gray-900">{formatCurrency(product.price)}</span>
              {product.originalPrice && (
                <span className="text-2xl text-gray-400 line-through font-medium">{formatCurrency(product.originalPrice)}</span>
              )}
            </div>
            <p className="text-gray-500 mt-8 leading-relaxed text-lg font-medium">{product.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 py-6 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/30 flex items-center justify-center space-x-4 active:scale-95"
            >
              <ShoppingCart className="h-7 w-7" />
              <span className="text-lg">Add to Cart</span>
            </button>
            <button
              onClick={() => product && toggleWishlist(product)}
              className="p-6 border border-gray-200 rounded-2xl hover:bg-gray-50 transition-all active:scale-95 shadow-sm"
            >
              <Heart className={cn("h-7 w-7 transition-colors", isLiked ? "fill-red-500 text-red-500" : "text-gray-400")} />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-indigo-50 rounded-2xl"><Truck className="h-6 w-6 text-indigo-600" /></div>
              <div>
                <p className="font-black text-gray-900 text-sm">Free Delivery</p>
                <p className="text-gray-500 text-xs font-medium">Orders over ₹4,999</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-indigo-50 rounded-2xl"><RotateCcw className="h-6 w-6 text-indigo-600" /></div>
              <div>
                <p className="font-black text-gray-900 text-sm">30 Days Return</p>
                <p className="text-gray-500 text-xs font-medium">Easy exchange</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-indigo-50 rounded-2xl"><Shield className="h-6 w-6 text-indigo-600" /></div>
              <div>
                <p className="font-black text-gray-900 text-sm">Secure Payment</p>
                <p className="text-gray-500 text-xs font-medium">100% Protected</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
