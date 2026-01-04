
import React, { useState, useEffect } from 'react';
import { AuthView, AppView, User } from './types';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import Dashboard from './components/Dashboard/Dashboard';
import ChatSection from './components/Chat/ChatSection';
import CommunityFeed from './components/Community/CommunityFeed';
import Profile from './components/Profile/Profile';
import Logo from './components/Branding/Logo';
import { UserCircle, LayoutDashboard, MessageCircle, Users, Bell } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<AuthView>(AuthView.LOGIN);
  const [appView, setAppView] = useState<AppView>(AppView.DASHBOARD);

  useEffect(() => {
    const savedUser = localStorage.getItem('active_supporter_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('active_supporter_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('active_supporter_user');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        {authView === AuthView.LOGIN && (
          <Login 
            onLogin={handleLogin} 
            onSwitchToRegister={() => setAuthView(AuthView.REGISTER)}
            onForgotPassword={() => setAuthView(AuthView.FORGOT_PASSWORD)}
          />
        )}
        {authView === AuthView.REGISTER && (
          <Register 
            onRegister={(user) => {
              handleLogin(user);
              setAuthView(AuthView.LOGIN);
            }}
            onSwitchToLogin={() => setAuthView(AuthView.LOGIN)}
          />
        )}
        {authView === AuthView.FORGOT_PASSWORD && (
          <ForgotPassword 
            onBackToLogin={() => setAuthView(AuthView.LOGIN)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-100 overflow-hidden">
      {/* Header */}
      <header className="bg-slate-950 text-white p-3 md:p-4 shadow-xl flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Logo size="sm" />
          <div className="flex flex-col">
            <h1 className="font-bold text-lg leading-none tracking-tight">Active Supporters</h1>
            <p className="text-[8px] md:text-[10px] text-blue-400 font-black uppercase tracking-widest mt-0.5 hidden sm:block">
              Fighting for Democracy
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>
          <div 
            className="flex items-center gap-2 cursor-pointer hover:bg-white/10 p-1.5 rounded-xl transition-colors border border-white/5"
            onClick={() => setAppView(AppView.PROFILE)}
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold leading-none">{currentUser.name}</p>
              <p className="text-[9px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">{currentUser.lga}</p>
            </div>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
              {currentUser.name[0]}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 scrollbar-hide">
        {appView === AppView.DASHBOARD && <Dashboard user={currentUser} />}
        {appView === AppView.CHAT && <ChatSection user={currentUser} />}
        {appView === AppView.COMMUNITY && <CommunityFeed user={currentUser} />}
        {appView === AppView.PROFILE && <Profile user={currentUser} onLogout={handleLogout} />}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:static md:bg-white md:px-12 py-3 flex justify-around md:justify-center md:gap-12 z-40">
        <NavItem 
          icon={<LayoutDashboard className="w-5 h-5" />} 
          label="Home" 
          active={appView === AppView.DASHBOARD} 
          onClick={() => setAppView(AppView.DASHBOARD)} 
        />
        <NavItem 
          icon={<MessageCircle className="w-5 h-5" />} 
          label="Chat" 
          active={appView === AppView.CHAT} 
          onClick={() => setAppView(AppView.CHAT)} 
        />
        <NavItem 
          icon={<Users className="w-5 h-5" />} 
          label="Forum" 
          active={appView === AppView.COMMUNITY} 
          onClick={() => setAppView(AppView.COMMUNITY)} 
        />
        <NavItem 
          icon={<UserCircle className="w-5 h-5" />} 
          label="Profile" 
          active={appView === AppView.PROFILE} 
          onClick={() => setAppView(AppView.PROFILE)} 
        />
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-200 min-w-[64px] ${active ? 'text-blue-700 font-bold' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <div className={`p-1.5 rounded-lg ${active ? 'bg-blue-50' : ''}`}>
      {icon}
    </div>
    <span className="text-[9px] font-bold uppercase tracking-wider">{label}</span>
  </button>
);

export default App;
