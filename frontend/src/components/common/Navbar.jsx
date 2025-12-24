import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Key, Settings, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { APP_NAME } from '../../utils/constants';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      logout();
      navigate('/login');
      toast.success('Logged out successfully! 👋');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const userInitial = user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity"
          >
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">
              A
            </div>
            <span className="font-bold text-lg">{APP_NAME}</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Notifications */}
            <button className="relative p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white group"
              >
                <div className="w-9 h-9 bg-white/30 rounded-full flex items-center justify-center font-semibold text-white group-hover:bg-white/40 transition-colors">
                  {userInitial}
                </div>
                <span className="font-medium text-sm">{user?.name}</span>
                <ChevronDown size={16} className={`transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl py-2 z-50 border border-gray-100 fade-in">
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                    <p className="text-sm font-bold text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{user?.email}</p>
                    <p className="text-xs text-gray-600 mt-1 inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold mt-2">
                      {user?.role}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      navigate('/change-password');
                    }}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 flex items-center transition-colors"
                  >
                    <Key size={16} className="mr-3 text-blue-600" />
                    Change Password
                  </button>
                  <button
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 flex items-center transition-colors"
                  >
                    <Settings size={16} className="mr-3 text-gray-600" />
                    Settings
                  </button>
                  <div className="border-t border-gray-100 my-1"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center transition-colors font-semibold"
                  >
                    <LogOut size={16} className="mr-3" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
              <Bell size={20} />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gradient-to-b from-blue-600 to-purple-600 border-t border-white/10 fade-in">
          <div className="px-4 py-4 space-y-3">
            <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
              <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center font-bold text-white text-lg">
                {userInitial}
              </div>
              <div>
                <p className="font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-blue-100">{user?.email}</p>
                <p className="text-xs text-blue-100 capitalize mt-1">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsMenuOpen(false);
                navigate('/change-password');
              }}
              className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-lg flex items-center transition-colors"
            >
              <Key size={18} className="mr-3" />
              Change Password
            </button>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-lg flex items-center transition-colors"
            >
              <Settings size={18} className="mr-3" />
              Settings
            </button>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-red-200 hover:bg-red-500/20 rounded-lg flex items-center transition-colors font-semibold"
            >
              <LogOut size={18} className="mr-3" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;