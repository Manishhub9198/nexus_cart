import React from 'react';
import { motion } from 'motion/react';
import { User, Package, Heart, Settings, LogOut, ChevronRight, CreditCard, MapPin, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Package, label: 'My Orders', description: 'Track, return or buy things again', path: '/orders' },
    { icon: Heart, label: 'Wishlist', description: 'Your saved items', path: '/wishlist' },
    { icon: CreditCard, label: 'Payments', description: 'Manage your payment methods', path: '/payments' },
    { icon: MapPin, label: 'Addresses', description: 'Manage your shipping addresses', path: '/addresses' },
    { icon: Bell, label: 'Notifications', description: 'Manage your alerts', path: '/notifications' },
    { icon: Settings, label: 'Settings', description: 'Privacy and account settings', path: '/settings' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 mb-16 pb-16 border-b border-gray-100">
        <div className="relative">
          <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
            <User className="h-16 w-16 text-indigo-600" />
          </div>
          <button className="absolute bottom-1 right-1 p-2 bg-white rounded-full shadow-lg border border-gray-100 text-gray-500 hover:text-indigo-600 transition-colors">
            <Settings className="h-4 w-4" />
          </button>
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-black text-gray-900 mb-2">John Doe</h1>
          <p className="text-gray-500 font-medium mb-4">john.doe@example.com</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-3">
            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-widest">Premium Member</span>
            <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest">Verified</span>
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
        {menuItems.map((item, idx) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => navigate(item.path)}
            className="flex items-center p-6 bg-white rounded-3xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all group text-left active:scale-95"
          >
            <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-indigo-50 transition-colors mr-6">
              <item.icon className="h-6 w-6 text-gray-600 group-hover:text-indigo-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-black text-gray-900 mb-1">{item.label}</h3>
              <p className="text-xs text-gray-500 font-medium">{item.description}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-indigo-600 transition-colors" />
          </motion.button>
        ))}
      </div>

      {/* Logout */}
      <button className="w-full flex items-center justify-center space-x-3 p-6 bg-gray-50 text-gray-500 font-black rounded-3xl hover:bg-red-50 hover:text-red-600 transition-all active:scale-95 group">
        <LogOut className="h-6 w-6 group-hover:rotate-12 transition-transform" />
        <span>Logout from this device</span>
      </button>

      <p className="text-center text-xs text-gray-400 mt-12 font-medium">
        NexusCart v1.0.4 • Member since February 2024
      </p>
    </div>
  );
};
