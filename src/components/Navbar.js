'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, User, LogOut, Home, Shield } from 'lucide-react';
import { authUtils } from '@/utils/auth';

export default function Navbar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const user = authUtils.getUser();

  const handleLogout = () => {
    authUtils.clearAuth();
    router.push('/');
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Shield className="w-8 h-8 text-indigo-600" />
            <span className="ml-2 text-xl font-bold text-gray-800">
              Mini Payment Gateway
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-indigo-50 rounded-lg transition"
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>
            <button
              onClick={() => router.push('/profile')}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-indigo-50 rounded-lg transition"
            >
              <User className="w-5 h-5" />
              Profile
            </button>
            <div className="border-l border-gray-300 h-8 mx-2"></div>
            <span className="text-sm text-gray-600">
              {user?.fullName || 'User'}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-indigo-600"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-2">
            <div className="text-sm text-gray-600 pb-2 border-b">
              {user?.fullName || 'User'}
            </div>
            <button
              onClick={() => {
                router.push('/dashboard');
                setIsOpen(false);
              }}
              className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-indigo-50 rounded-lg transition"
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>
            <button
              onClick={() => {
                router.push('/profile');
                setIsOpen(false);
              }}
              className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-indigo-50 rounded-lg transition"
            >
              <User className="w-5 h-5" />
              Profile
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}


