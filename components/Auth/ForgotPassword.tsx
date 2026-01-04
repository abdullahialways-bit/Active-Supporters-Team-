
import React, { useState } from 'react';
import { LifeBuoy, ChevronLeft, Send, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordProps {
  onBackToLogin: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBackToLogin }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 text-center animate-in fade-in zoom-in-95 duration-500">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Recovery Sent!</h2>
        <p className="text-slate-500 mb-8">
          We've sent a password reset link to <span className="font-bold text-slate-900">{email}</span>. Please check your inbox and spam folder.
        </p>
        <button 
          onClick={onBackToLogin}
          className="w-full bg-blue-700 text-white font-bold py-3 rounded-xl hover:bg-blue-800 transition-colors"
        >
          Return to Login
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="bg-slate-100 p-8 text-center">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
          <LifeBuoy className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Password Recovery</h2>
        <p className="text-slate-500 mt-2">Enter your email to reset your password</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div>
          <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Email Address</label>
          <input 
            type="email" required
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors"
        >
          <Send className="w-5 h-5" />
          Send Reset Link
        </button>

        <button 
          type="button"
          onClick={onBackToLogin}
          className="w-full flex items-center justify-center gap-2 text-slate-500 text-sm hover:text-blue-700 transition-colors py-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
