import React from 'react';
import { Zap, Moon, Sun } from 'lucide-react';
import { Tab } from '../utils/constants';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  user: any;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setShowProfile: (show: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  user, 
  theme, 
  toggleTheme, 
  setShowProfile 
}) => {
  return (
    <nav className="glass-card m-4 px-6 py-4 flex items-center justify-between sticky top-4 z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none">
          <Zap size={24} />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold tracking-tight dark:text-white">Pear Media</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-widest">AI Lab</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('creative')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'creative' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            Creative
          </button>
          <button 
            onClick={() => setActiveTab('style')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'style' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            Style
          </button>
          {user && (
            <button 
              onClick={() => setActiveTab('history')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'history' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
            >
              History
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 pl-4 border-l border-slate-200 dark:border-slate-700">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{user.displayName}</p>
                <button onClick={() => setShowProfile(true)} className="text-[10px] font-bold text-primary uppercase tracking-widest hover:text-indigo-600 transition-colors">
                  View Profile
                </button>
              </div>
              <button onClick={() => setShowProfile(true)} className="relative group">
                <img src={user.photoURL || ''} alt="Profile" className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-700 shadow-sm transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <Zap size={20} />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
