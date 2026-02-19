import React from 'react';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatCurrency, cn } from '../utils/cn';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group bg-white rounded-xl sm:rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-all active:scale-90 z-10"
        >
          <Heart className={cn("h-4 w-4 sm:h-5 sm:w-5", isLiked && "fill-red-500 text-red-500")} />
        </button>
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-amber-400 text-amber-950 text-[8px] sm:text-[10px] font-bold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded uppercase tracking-wider">
            Best Seller
          </span>
        )}
      </div>

      <div className="p-4 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center space-x-1.5 mb-2 sm:mb-3">
          <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-amber-400 text-amber-400" />
          <span className="text-[11px] sm:text-xs font-bold text-gray-700">{product.rating}</span>
          <span className="text-[11px] sm:text-xs text-gray-400 font-medium">({product.reviewsCount})</span>
        </div>

        <Link to={`/product/${product.id}`} className="flex-1">
          <h3 className="text-sm sm:text-base font-bold text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors mb-1.5 sm:mb-2 leading-snug">
            {product.name}
          </h3>
          <p className="text-[11px] sm:text-xs text-gray-500 line-clamp-1 mb-4 sm:mb-5 font-medium uppercase tracking-wider">{product.category}</p>
        </Link>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-base sm:text-xl font-black text-gray-900">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <span className="text-[11px] sm:text-xs text-gray-400 line-through font-medium">{formatCurrency(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="p-2.5 sm:p-3 bg-indigo-600 text-white rounded-xl sm:rounded-2xl hover:bg-indigo-700 transition-all duration-300 active:scale-90 shadow-lg shadow-indigo-600/20"
          >
            <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
