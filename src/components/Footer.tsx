import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">N</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900">NexusCart</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              NexusCart is the world's leading premium e-commerce platform, delivering quality products and exceptional experiences to millions of customers worldwide.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"><Facebook className="h-5 w-5" /></button>
              <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"><Twitter className="h-5 w-5" /></button>
              <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"><Instagram className="h-5 w-5" /></button>
              <button className="p-2 bg-gray-50 rounded-lg text-gray-400 hover:text-indigo-600 transition-colors"><Youtube className="h-5 w-5" /></button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6">Shop</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">All Products</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Electronics</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Fashion</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Home Essentials</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Help Center</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Track Order</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Returns & Refunds</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Shipping Info</Link></li>
              <li><Link to="/" className="hover:text-indigo-600 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-indigo-600 mt-0.5" />
                <span>123 Innovation Way, Tech City, TC 10101</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-indigo-600" />
                <span>+1 (555) 000-Nexus</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-indigo-600" />
                <span>support@nexuscart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-400">© 2026 NexusCart Inc. All rights reserved.</p>
          <div className="flex space-x-6 text-xs text-gray-400">
            <Link to="/" className="hover:text-gray-600">Privacy Policy</Link>
            <Link to="/" className="hover:text-gray-600">Terms of Service</Link>
            <Link to="/" className="hover:text-gray-600">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
