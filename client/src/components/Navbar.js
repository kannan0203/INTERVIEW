import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { FiMenu, FiLogOut, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`${darkMode ? 'dark-mode' : ''} sticky top-0 z-50 shadow-lg`}>
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <h1 className="text-2xl font-bold text-white">Interview Simulator</h1>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-200 dark-mode:hover:bg-gray-700"
            >
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            <div className="hidden md:flex gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className={`px-4 py-2 rounded-lg ${location.pathname === '/dashboard' ? 'bg-white text-purple-600' : 'text-white hover:bg-purple-700'}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/practice')}
                className={`px-4 py-2 rounded-lg ${location.pathname === '/practice' ? 'bg-white text-purple-600' : 'text-white hover:bg-purple-700'}`}
              >
                Practice
              </button>
              <button
                onClick={() => navigate('/leaderboard')}
                className={`px-4 py-2 rounded-lg ${location.pathname === '/leaderboard' ? 'bg-white text-purple-600' : 'text-white hover:bg-purple-700'}`}
              >
                Leaderboard
              </button>
            </div>

            <div className="flex items-center gap-3 border-l-2 border-gray-400 pl-4">
              <span className="text-white text-sm">{user.name}</span>
              <button
                onClick={handleLogout}
                className="p-2 bg-red-500 rounded-lg text-white hover:bg-red-600 transition"
              >
                <FiLogOut size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
