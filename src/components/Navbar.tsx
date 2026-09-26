import React, { useState } from 'react';
import { NavTab, UserProfile } from '../types';
import { User, Menu, X, Moon, Sun, ArrowUpRight, LogIn, UserPlus, LogOut, ChevronDown, Activity, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  theme?: 'light' | 'dark';
  onThemeChange?: () => void;
  user?: UserProfile | null;
  onOpenAuthModal?: (mode?: 'login' | 'signup') => void;
  onOpenUserProfile?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  theme = 'dark',
  onThemeChange,
  user,
  onOpenAuthModal,
  onOpenUserProfile,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navItems: { tab: NavTab; label: string }[] = [
    { tab: 'hero', label: 'Overview' },
    { tab: 'scanner', label: 'ATS Scanner' },
    { tab: 'dashboard', label: 'History' },
    { tab: 'analytics', label: 'Analytics' },
    { tab: 'pricing', label: 'Pricing' },
  ];

  const handleTabClick = (tab: NavTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  const isLoggedIn = Boolean(user && user.isLoggedIn);

  return (
    <header className="bg-[#090d16]/80 backdrop-blur-xl border-b border-slate-800/80 sticky top-0 z-50 transition-colors duration-300 w-full">
      <div className="flex justify-between items-center w-full px-4 sm:px-8 lg:px-12 py-3.5 max-w-[1750px] mx-auto relative">
        {/* Brand Logo */}
        <div
          onClick={() => handleTabClick('hero')}
          className="cursor-pointer flex items-center space-x-3 font-bold text-xl md:text-2xl text-white tracking-tight hover:opacity-90 transition-opacity select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold shadow-sm ring-1 ring-blue-500/50">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-xl md:text-2xl">
            Resu<span className="text-blue-500">Metrics</span>
          </span>
          <span className="hidden sm:inline-block text-[11px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
            PRO
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1.5 lg:space-x-2.5 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800/80">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons & User Auth Profile */}
        <div className="flex items-center space-x-3">
          {/* Prominent "Scan Resume" CTA */}
          <button
            onClick={() => handleTabClick('scanner')}
            className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-lg transition-all cursor-pointer shadow-sm hover:shadow active:scale-[0.98]"
          >
            <span>Scan Resume</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {/* Theme Toggle */}
          <button
            title="Toggle Theme"
            onClick={onThemeChange}
            className="text-slate-400 hover:text-white transition-colors duration-200 p-2.5 rounded-lg hover:bg-slate-800/60 cursor-pointer border border-transparent hover:border-slate-700/50"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>

          {/* AUTH STATE USER CONTROLS */}
          {isLoggedIn ? (
            /* Logged In User Avatar Dropdown */
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2.5 text-slate-200 hover:text-white transition-all duration-200 p-2 rounded-xl hover:bg-slate-800/60 cursor-pointer border border-slate-700/60 bg-slate-900/80"
              >
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-blue-500/50"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                )}
                <span className="hidden lg:inline text-sm font-semibold text-slate-200">
                  {user?.name?.split(' ')[0]}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* User Dropdown Menu */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl p-2 shadow-2xl space-y-1 z-50 animate-fade-in">
                  <div className="px-3 py-2.5 border-b border-slate-800 space-y-1 flex items-center space-x-3">
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border border-blue-500 shrink-0"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                    )}
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-100 truncate">{user?.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                      {user?.provider === 'google.com' && (
                        <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded bg-blue-500/15 text-blue-400 text-[9px] font-bold">
                          Google Verified
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onOpenUserProfile?.();
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white flex items-center space-x-2 transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4 text-blue-400" />
                    <span>Account Profile</span>
                  </button>

                  <button
                    onClick={() => handleTabClick('dashboard')}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white flex items-center space-x-2 transition-colors cursor-pointer"
                  >
                    <Activity className="w-4 h-4 text-emerald-400" />
                    <span>Saved Scans</span>
                  </button>

                  <div className="border-t border-slate-800 pt-1">
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout?.();
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-rose-400 hover:bg-rose-500/10 flex items-center space-x-2 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Logged Out Guest Controls (Log In & Sign Up buttons) */
            <div className="hidden sm:flex items-center space-x-2">
              <button
                onClick={() => onOpenAuthModal?.('login')}
                className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-slate-400" />
                <span>Log In</span>
              </button>

              <button
                onClick={() => onOpenAuthModal?.('signup')}
                className="px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Get Started</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-300 p-1.5 rounded-lg focus:outline-none hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-2 animate-fade-in shadow-2xl">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                onClick={() => handleTabClick(item.tab)}
                className={`block w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-800 space-y-2">
            {isLoggedIn ? (
              <>
                <div className="px-3 py-2 bg-slate-800/80 rounded-lg border border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover border border-blue-500"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center">
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-slate-200">{user?.name}</p>
                      <p className="text-[10px] text-slate-400">{user?.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenUserProfile?.();
                    }}
                    className="text-xs text-blue-400 font-semibold hover:underline"
                  >
                    Profile
                  </button>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout?.();
                  }}
                  className="w-full py-2 bg-rose-500/10 text-rose-400 border border-rose-500/30 font-semibold text-xs rounded-lg flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuthModal?.('login');
                  }}
                  className="py-2 bg-slate-800 text-slate-200 font-semibold text-xs rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer border border-slate-700"
                >
                  <LogIn className="w-4 h-4 text-slate-400" />
                  <span>Log In</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuthModal?.('signup');
                  }}
                  className="py-2 bg-blue-600 text-white font-semibold text-xs rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Get Started</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
