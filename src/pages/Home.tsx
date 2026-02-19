import React from 'react';
import { PromoSlider } from '../components/PromoSlider';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

export const Home = () => {
  return (
    <div className="pb-32 md:pb-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
      <div className="mt-6 sm:mt-10 mb-16 sm:mb-24">
        <PromoSlider />
      </div>

      {/* Categories Bar */}
      <div className="mb-20 sm:mb-32">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">Explore Categories</h2>
          <button className="text-indigo-600 font-bold text-xs sm:text-sm hover:underline">View All</button>
        </div>
        
        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-4 sm:pb-0 sm:grid sm:grid-cols-6 gap-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat, idx) => {
            const IconComponent = (Icons as any)[cat.icon];
            return (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex-shrink-0 w-28 sm:w-auto flex flex-col items-center group active:scale-95"
              >
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-3">
                  <div className="absolute inset-0 bg-indigo-600 rounded-full scale-0 group-hover:scale-105 transition-transform duration-300 opacity-10" />
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-white shadow-md group-hover:border-indigo-500 transition-all duration-300">
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center border border-gray-100 group-hover:bg-indigo-600 transition-colors duration-300">
                    <IconComponent className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-gray-700 group-hover:text-indigo-600 whitespace-nowrap transition-colors">{cat.name}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      <div className="mb-24 sm:mb-36">
        <div className="flex items-center justify-between mb-10 sm:mb-14">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">Trending Now</h2>
            <p className="text-gray-500 text-xs sm:text-sm">Handpicked favorites just for you</p>
          </div>
          <div className="hidden sm:flex space-x-2">
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"><Icons.ChevronLeft className="h-5 w-5" /></button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"><Icons.ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {MOCK_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (idx % 4) * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-32 sm:mt-48">
        <div className="bg-indigo-600 rounded-3xl p-8 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-400/20 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl" />
          
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 relative z-10">Join the Nexus Insider</h2>
          <p className="text-indigo-100 mb-8 max-w-md mx-auto relative z-10">Get early access to new drops, exclusive discounts, and personalized recommendations.</p>
          
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto relative z-10">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
            />
            <button className="px-8 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-all shadow-xl">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
