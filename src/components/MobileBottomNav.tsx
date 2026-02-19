import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingCart, User, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { cn } from '../utils/cn';

export const MobileBottomNav = () => {
  const location = useLocation();
  const { totalItems } = useCart();
  const { totalWishlistItems } = useWishlist();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist', badge: totalWishlistItems },
    { icon: ShoppingCart, label: 'Cart', path: '/cart', badge: totalItems },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 z-50 flex justify-between items-center safe-area-bottom">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center p-2 transition-all relative",
              isActive ? "text-indigo-600" : "text-gray-400"
            )}
          >
            <Icon className={cn("h-6 w-6", isActive && "stroke-[2.5px]")} />
            <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">{item.label}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute top-1 right-1 bg-indigo-600 text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
};
