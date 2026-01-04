
import React from 'react';
import { User } from '../../types';
import { LogOut, Settings, Shield, CreditCard, ChevronRight, HelpCircle } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
        <div className="h-32 bg-gradient-to-r from-blue-700 to-indigo-800"></div>
        <div className="px-6 pb-6 relative">
          <div className="absolute -top-12 left-6">
            <div className="w-24 h-24 bg-white rounded-2xl p-1 shadow-xl">
              <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center font-black text-3xl text-slate-400">
                {user.name[0]}
              </div>
            </div>
          </div>
          <div className="pt-16">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">{user.name}</h2>
                <p className="text-slate-500 flex items-center gap-2">
                  {user.email} • {user.phone}
                </p>
              </div>
              <button className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors">
                Edit Profile
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
              <ProfileStat label="Ward" value={user.ward} />
              <ProfileStat label="LGA" value={user.lga} />
              <ProfileStat label="Member Since" value="Jan 2024" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <ProfileLink icon={<Shield className="text-blue-600" />} label="Security Settings" sub="Password & 2FA" />
        <ProfileLink icon={<CreditCard className="text-emerald-600" />} label="Donation History" sub="Foundation contributions" />
        <ProfileLink icon={<Settings className="text-slate-600" />} label="App Preferences" sub="Notifications & Theme" />
        <ProfileLink icon={<HelpCircle className="text-indigo-600" />} label="Support Center" sub="Help & Documentation" />
        
        <button 
          onClick={onLogout}
          className="w-full bg-white border border-red-100 p-4 rounded-xl flex items-center justify-between hover:bg-red-50 transition-all group mt-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-2 bg-red-100 rounded-lg text-red-600 group-hover:scale-110 transition-transform">
              <LogOut className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-bold text-red-600">Logout</p>
              <p className="text-xs text-red-400">Sign out of your account</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-red-200" />
        </button>
      </div>

      <div className="text-center mt-8">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Active Supporters v1.0.2</p>
        <p className="text-[10px] text-slate-400 font-medium">Build for Adamawa State Development</p>
      </div>
    </div>
  );
};

const ProfileStat: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="text-center">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-0.5">{label}</p>
    <p className="text-sm font-bold text-slate-800 leading-tight truncate">{value}</p>
  </div>
);

const ProfileLink: React.FC<{ icon: React.ReactNode, label: string, sub: string }> = ({ icon, label, sub }) => (
  <button className="w-full bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between hover:shadow-md hover:-translate-y-0.5 transition-all group">
    <div className="flex items-center gap-4">
      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-white transition-colors">
        {icon}
      </div>
      <div className="text-left">
        <p className="font-bold text-slate-800 text-sm leading-none mb-1">{label}</p>
        <p className="text-xs text-slate-400">{sub}</p>
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-slate-300" />
  </button>
);

export default Profile;
