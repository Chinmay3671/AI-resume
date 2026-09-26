import React, { useState, useEffect, useMemo } from 'react';
import { NavTab, ScanItem, UserStats, UserProfile } from './types';
import { INITIAL_SCANS, INITIAL_STATS } from './data/initialData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScannerView } from './components/ScannerView';
import { DashboardView } from './components/DashboardView';
import { AnalyticsHubView } from './components/AnalyticsHubView';
import { PricingView } from './components/PricingView';
import { AuthModal } from './components/AuthModal';
import { User, Shield, FileText, CheckCircle2, X, Sparkles, LogOut, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('hero');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('resumetrics_theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  // User Authentication State
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('resumetrics_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.isLoggedIn) {
          return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [scans, setScans] = useState<ScanItem[]>(() => {
    const saved = localStorage.getItem('resumetrics_scans');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_SCANS;
  });

  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(user?.name || 'Chinmay U.');

  const [activeScanResult, setActiveScanResult] = useState<ScanItem | null>(null);
  const [activeModal, setActiveModal] = useState<'userProfile' | 'privacy' | 'terms' | 'ats' | null>(null);

  // Sync user state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('resumetrics_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('resumetrics_user');
    }
  }, [user]);

  // Sync theme to localStorage and DOM
  useEffect(() => {
    localStorage.setItem('resumetrics_theme', theme);
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark-mode');
      html.classList.remove('light-mode');
    } else {
      html.classList.add('light-mode');
      html.classList.remove('dark-mode');
    }
  }, [theme]);

  // Sync scans to localStorage
  useEffect(() => {
    localStorage.setItem('resumetrics_scans', JSON.stringify(scans));
  }, [scans]);

  // Toast notification timer
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleLoginSuccess = (authenticatedUser: UserProfile) => {
    setUser(authenticatedUser);
    triggerToast(`Welcome back, ${authenticatedUser.name}!`);
  };

  const handleLogout = async () => {
    const prevName = user?.name;
    try {
      const { signOutFromFirebase } = await import('./firebase');
      await signOutFromFirebase();
    } catch (e) {}
    localStorage.removeItem('resumetrics_user');
    setUser(null);
    triggerToast(`Logged out successfully. See you soon${prevName ? ', ' + prevName : ''}!`);
  };

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  // Recalculate stats dynamically based on scan history
  const stats: UserStats = useMemo(() => ({
    totalAnalyzed: scans.length,
    avgAtsScore: scans.length > 0
      ? Math.round(scans.reduce((acc, curr) => acc + curr.atsScore, 0) / scans.length)
      : 0,
    aiRewritesUsed: INITIAL_STATS.aiRewritesUsed + scans.reduce((acc, curr) => acc + (curr.bulletPoints?.length || 0), 0),
  }), [scans]);

  const handleScanCompleted = (newScan: ScanItem) => {
    setScans((prev) => [newScan, ...prev]);
    setActiveScanResult(newScan);
  };

  const handleViewScan = (scan: ScanItem) => {
    setActiveScanResult(scan);
    setActiveTab('scanner');
  };

  const handleDeleteScan = (id: string) => {
    setScans((prev) => prev.filter((s) => s.id !== id));
    if (activeScanResult?.id === id) {
      setActiveScanResult(null);
    }
  };

  const handleResetHistory = () => {
    setScans(INITIAL_SCANS);
    setActiveScanResult(null);
    localStorage.removeItem('resumetrics_scans');
  };

  const handleTabChange = (tab: NavTab) => {
    if (tab !== 'scanner') {
      setActiveScanResult(null);
    }
    setActiveTab(tab);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-blue-600/30 selection:text-white transition-colors duration-300">
      {/* Toast Banner Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 border border-emerald-500/50 text-emerald-400 text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl flex items-center space-x-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        theme={theme}
        onThemeChange={toggleTheme}
        user={user}
        onOpenAuthModal={openAuthModal}
        onLogout={handleLogout}
        onOpenUserProfile={() => {
          setNameInput(user?.name || '');
          setIsEditingName(false);
          setActiveModal('userProfile');
        }}
      />

      {/* Main View Router */}
      <main className="flex-grow">
        {activeTab === 'hero' && (
          <HeroSection
            onNavigate={handleTabChange}
          />
        )}

        {activeTab === 'scanner' && (
          <ScannerView
            onScanCompleted={handleScanCompleted}
            activeScanResult={activeScanResult}
            onClearActiveResult={() => setActiveScanResult(null)}
          />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            scans={scans}
            stats={stats}
            onViewScan={handleViewScan}
            onDeleteScan={handleDeleteScan}
            onResetHistory={handleResetHistory}
            onNavigateScanner={() => {
              setActiveScanResult(null);
              setActiveTab('scanner');
            }}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsHubView scans={scans} />}

        {activeTab === 'pricing' && <PricingView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 text-xs text-slate-400 w-full">
        <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 ResuMetrics. Professional Resume Diagnostics & Optimization.</p>
          <div className="flex space-x-6">
            <span
              onClick={() => setActiveModal('privacy')}
              className="hover:text-slate-200 cursor-pointer transition-colors"
            >
              Privacy Policy
            </span>
            <span
              onClick={() => setActiveModal('terms')}
              className="hover:text-slate-200 cursor-pointer transition-colors"
            >
              Terms of Service
            </span>
            <span
              onClick={() => setActiveModal('ats')}
              className="hover:text-slate-200 cursor-pointer transition-colors"
            >
              ATS Standards
            </span>
          </div>
        </div>
      </footer>

      {/* Auth Modal (Log In / Sign Up) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialMode={authModalMode}
      />

      {/* Modal Dialogs */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* User Profile Modal */}
            {activeModal === 'userProfile' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
                  {user?.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={user.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-blue-500 shadow-md shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-extrabold text-lg flex items-center justify-center shrink-0">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}
                  <div className="flex-grow">
                    {isEditingName ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          className="bg-slate-950 border border-blue-500 text-slate-100 text-sm rounded-lg px-2.5 py-1 focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => {
                            if (nameInput.trim() && user) {
                              setUser({ ...user, name: nameInput.trim() });
                            }
                            setIsEditingName(false);
                          }}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-bold text-white">{user?.name || 'Guest User'}</h3>
                        <button
                          onClick={() => {
                            setNameInput(user?.name || '');
                            setIsEditingName(true);
                          }}
                          className="text-[11px] text-blue-400 hover:underline cursor-pointer"
                        >
                          (Edit)
                        </button>
                      </div>
                    )}
                    <p className="text-xs text-slate-300">{user?.role || 'Job Hunter'}</p>
                    <p className="text-[11px] text-slate-400">{user?.email || 'Not logged in'}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span>Account Status:</span>
                    <span className="text-emerald-400 font-bold">
                      {user?.isLoggedIn ? 'Authenticated' : 'Guest'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span>Account Tier:</span>
                    <span className="text-blue-400 font-bold">{user?.tier || 'Pro Candidate'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span>Scans Completed:</span>
                    <span className="text-white font-semibold">{scans.length}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span>Enhanced Bullets:</span>
                    <span className="text-slate-200 font-semibold">{stats.aiRewritesUsed}</span>
                  </div>
                </div>

                {user?.isLoggedIn && (
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      handleLogout();
                    }}
                    className="w-full py-2 bg-rose-500/10 text-rose-400 border border-rose-500/30 font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 cursor-pointer hover:bg-rose-500/20 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out of Account</span>
                  </button>
                )}
              </div>
            )}

            {/* Privacy Modal */}
            {activeModal === 'privacy' && (
              <div className="space-y-3 text-xs text-slate-300">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span>Privacy Policy & Data Security</span>
                </h3>
                <p className="leading-relaxed">
                  ResuMetrics evaluates uploaded documents securely in real-time. No personal resume content is sold, redistributed, or stored indefinitely without your explicit action.
                </p>
              </div>
            )}

            {/* Terms Modal */}
            {activeModal === 'terms' && (
              <div className="space-y-3 text-xs text-slate-300">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-blue-400" />
                  <span>Terms of Service</span>
                </h3>
                <p className="leading-relaxed">
                  By using ResuMetrics, you agree to optimize documents you own or have permission to submit.
                </p>
              </div>
            )}

            {/* ATS Guidelines Modal */}
            {activeModal === 'ats' && (
              <div className="space-y-3 text-xs text-slate-300">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Industry ATS Best Practices</span>
                </h3>
                <ul className="list-disc pl-4 space-y-1.5 leading-relaxed">
                  <li>Use clean standard headings (Experience, Education, Skills, Projects).</li>
                  <li>Avoid multi-column tables or header/footer contact details that cause parser dropouts.</li>
                  <li>Incorporate exact technical competencies referenced in target role descriptions.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
