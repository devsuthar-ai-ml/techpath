import { Link } from 'react-router-dom';
import { Code, Menu, X, Moon, Sun, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className={`bg-slate-900 text-white shadow-lg ${isDark ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <Code className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold">TechPath</span>
          </Link>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
              <Link to="/ai-ml" className="hover:text-blue-400 transition-colors">AI/ML</Link>
              <Link to="/data" className="hover:text-blue-400 transition-colors">Data</Link>
              <Link to="/cyber" className="hover:text-blue-400 transition-colors">Cyber</Link>
              <Link to="/fullstack" className="hover:text-blue-400 transition-colors py-2">Full Stack</Link>
              <Link to="/devops" className="hover:text-blue-400 transition-colors">DevOps</Link>
              <Link to="/cloud" className="hover:text-blue-400 transition-colors">Cloud</Link>
              <Link to="/practice" className="hover:text-blue-400 transition-colors">Practice</Link>
              <Link to="/profile" className="hover:text-blue-400 transition-colors">Profile</Link>
              <Link to="/pricing" className="hover:text-blue-400 transition-colors">Pricing</Link>
            </nav>

            {/* Authentication Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm">Welcome, {user.displayName || user.email}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 px-3 py-1 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="px-3 py-1 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-blue-600 px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="hover:text-blue-400 transition-colors py-2">Home</Link>
              <Link to="/ai-ml" className="hover:text-blue-400 transition-colors py-2">AI/ML</Link>
              <Link to="/data" className="hover:text-blue-400 transition-colors py-2">Data</Link>
              <Link to="/cyber" className="hover:text-blue-400 transition-colors py-2">Cyber</Link>
              <Link to="/fullstack" className="hover:text-blue-400 transition-colors py-2">Full Stack</Link>
              <Link to="/devops" className="hover:text-blue-400 transition-colors py-2">DevOps</Link>
              <Link to="/cloud" className="hover:text-blue-400 transition-colors py-2">Cloud</Link>
              <Link to="/practice" className="hover:text-blue-400 transition-colors py-2">Practice</Link>
              <Link to="/profile" className="hover:text-blue-400 transition-colors py-2">Profile</Link>
              <Link to="/pricing" className="hover:text-blue-400 transition-colors py-2">Pricing</Link>

              {/* Mobile Authentication */}
              <div className="border-t border-slate-700 mt-4 pt-4 space-y-2">
                {user ? (
                  <div className="space-y-2">
                    <div className="text-sm text-gray-300 px-2">
                      Welcome, {user.displayName || user.email}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 w-full px-2 py-2 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      className="block px-2 py-2 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      className="block bg-blue-600 px-2 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;