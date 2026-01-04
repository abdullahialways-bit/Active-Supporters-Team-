
import React, { useState } from 'react';
import { KeyRound, Mail } from 'lucide-react';
import { User } from '../../types';
import Logo from '../Branding/Logo';

interface LoginProps {
  onLogin: (user: User) => void;
  onSwitchToRegister: () => void;
  onForgotPassword: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onSwitchToRegister, onForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User = {
      id: '123',
      name: 'Adamawa Supporter',
      email: email,
      phone: '08000000000',
      state: 'ADAMAWA',
      lga: 'YOLA NORTH',
      ward: 'ALKALAWA'
    };
    onLogin(mockUser);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-slate-950 p-8 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/20 to-transparent"></div>
        <div className="relative z-10 flex flex-col items-center">
          <Logo size="lg" className="mb-4" />
          <h2 className="text-3xl font-extrabold tracking-tight">Active Supporters</h2>
          <p className="text-blue-200 text-xs font-bold uppercase tracking-[0.2em] mt-2 opacity-80">Fighting for Democracy</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="email" required
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-300"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
            <button 
              type="button"
              onClick={onForgotPassword}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="password" required
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-xl shadow-slate-100 hover:-translate-y-0.5"
        >
          Sign In to Portal
        </button>

        <div className="text-center pt-2">
          <p className="text-sm text-slate-500">
            Don't have an account?{' '}
            <button 
              type="button"
              onClick={onSwitchToRegister}
              className="text-blue-700 font-bold hover:underline"
            >
              Register Now
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
