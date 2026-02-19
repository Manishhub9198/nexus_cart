import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/cn';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="h-12 w-12 text-gray-300" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-12 max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Let's find something special for you.</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-3 px-10 py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
        >
          <span>Start Shopping</span>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16 sm:py-24">
      <h1 className="text-4xl font-black text-gray-900 mb-12">Shopping Cart ({totalItems})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center space-x-8 p-8 bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors -mt-1 -mr-1"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-6 font-medium uppercase tracking-wider">{item.category}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-5 bg-gray-50 rounded-2xl p-1.5">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-white rounded-xl transition-all shadow-sm active:scale-90"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-black text-base w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-white rounded-xl transition-all shadow-sm active:scale-90"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xl font-black text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[2rem] border border-gray-100 p-10 shadow-sm sticky top-28">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Order Summary</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">{formatCurrency(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Shipping</span>
                <span className="text-emerald-600 font-black uppercase text-xs tracking-widest">Free</span>
              </div>
              <div className="flex justify-between text-gray-500 font-medium">
                <span>Tax (8%)</span>
                <span className="font-bold text-gray-900">{formatCurrency(totalPrice * 0.08)}</span>
              </div>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
                <span className="text-xl font-black text-gray-900">Total</span>
                <span className="text-2xl font-black text-indigo-600">{formatCurrency(totalPrice * 1.08)}</span>
              </div>
            </div>

            <button className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center space-x-3 active:scale-95">
              <span>Checkout Now</span>
              <ArrowRight className="h-6 w-6" />
            </button>

            <p className="text-center text-xs text-gray-400 mt-6">
              By proceeding to checkout, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
