
import React, { useState } from 'react';
import { LGAS, ADAMAWA_DATA } from '../../data';
import { User } from '../../types';
import { ChevronLeft, MapPin } from 'lucide-react';
import Logo from '../Branding/Logo';

interface RegisterProps {
  onRegister: (user: User) => void;
  onSwitchToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    lga: '',
    ward: ''
  });

  const [error, setError] = useState('');

  const selectedWards = formData.lga ? ADAMAWA_DATA[formData.lga] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (!formData.lga || !formData.ward) {
      setError('Please select your LGA and Ward');
      return;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      state: 'ADAMAWA',
      lga: formData.lga,
      ward: formData.ward
    };

    onRegister(newUser);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 p-6 text-white text-center flex flex-col items-center">
        <Logo size="md" className="mb-2" />
        <h2 className="text-2xl font-bold">Join Active Supporters</h2>
        <p className="text-blue-200 text-[10px] font-bold tracking-widest uppercase opacity-70">Fighting for Democracy</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">{error}</div>}
        
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Full Name</label>
            <input 
              type="text" required
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Email Address</label>
            <input 
              type="email" required
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Phone Number</label>
            <input 
              type="tel" required
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="080..."
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Constituency</h3>
            </div>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">State</label>
                <input 
                  type="text" disabled 
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-400 cursor-not-allowed"
                  value="ADAMAWA"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-600 mb-1 uppercase">LGA</label>
                <select 
                  required
                  className="w-full px-4 py-2 bg-white border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.lga}
                  onChange={(e) => setFormData({...formData, lga: e.target.value, ward: ''})}
                >
                  <option value="">Select LGA</option>
                  {LGAS.map(lga => <option key={lga} value={lga}>{lga}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-600 mb-1 uppercase">Ward</label>
                <select 
                  required
                  disabled={!formData.lga}
                  className="w-full px-4 py-2 bg-white border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none disabled:opacity-50"
                  value={formData.ward}
                  onChange={(e) => setFormData({...formData, ward: e.target.value})}
                >
                  <option value="">Select Ward</option>
                  {selectedWards.map(ward => <option key={ward} value={ward}>{ward}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Password</label>
              <input 
                type="password" required
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Confirm</label>
              <input 
                type="password" required
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors shadow-lg shadow-slate-200 mt-2"
        >
          Complete Registration
        </button>

        <button 
          type="button"
          onClick={onSwitchToLogin}
          className="w-full flex items-center justify-center gap-2 text-slate-500 text-sm hover:text-blue-700 transition-colors py-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default Register;
