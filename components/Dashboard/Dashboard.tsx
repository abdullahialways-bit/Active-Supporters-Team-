
import React from 'react';
import { User } from '../../types';
import { MapPin, Users, Calendar, TrendingUp, HandHeart, ShieldCheck } from 'lucide-react';
import Logo from '../Branding/Logo';

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in duration-700">
      {/* Welcome Banner */}
      <div className="bg-slate-950 rounded-2xl p-6 md:p-8 text-white mb-8 shadow-2xl relative overflow-hidden border border-white/5">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Logo size="sm" />
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-400">Fighting for Democracy</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-black mb-1">Welcome, {user.name.split(' ')[0]}!</h2>
            <p className="text-slate-400 flex items-center gap-2 text-sm md:text-base">
              <MapPin className="w-4 h-4 text-blue-500" />
              Verified Supporter: {user.ward}, {user.lga}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl px-4 py-2 border border-white/10 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-[8px] uppercase font-bold text-slate-500">Member Status</p>
                  <p className="text-xs font-bold">Active Platinum</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <Logo size="xl" className="opacity-10 absolute -right-10 -bottom-10 rotate-12 scale-150" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Users className="text-blue-600" />} label="Supporters in LGA" value="1,248" delta="+12%" />
        <StatCard icon={<Calendar className="text-slate-600" />} label="Upcoming Events" value="5" delta="Next: Mon" />
        <StatCard icon={<TrendingUp className="text-emerald-600" />} label="LGA Ranking" value="#3" delta="Top 5%" />
        <StatCard icon={<HandHeart className="text-rose-600" />} label="Foundation Impact" value="₦2.4M" delta="This Month" />
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* News Feed */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Foundation Updates</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline">See All</button>
          </div>
          <div className="space-y-4">
            <NewsItem 
              title="Health Outreach: Mubi North"
              excerpt="Active Supporters is organizing a medical screening exercise for residents..."
              date="2 hours ago"
              image="https://picsum.photos/seed/med/800/400"
            />
            <NewsItem 
              title="2024 Educational Scholarship"
              excerpt="Applications are now open for tertiary students from Adamawa State..."
              date="Yesterday"
              image="https://picsum.photos/seed/edu/800/400"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Logo size="sm" className="scale-50 -ml-4" />
              LGA Leadership
            </h3>
            <div className="space-y-4">
              <LeaderItem name="Hon. Ibrahim Musa" role="LGA Coordinator" lga={user.lga} />
              <LeaderItem name="Dr. Fatima Yusuf" role="Foundation Lead" lga={user.lga} />
              <LeaderItem name="Musa Bello" role="Ward Representative" lga={user.ward} />
            </div>
            <button className="w-full mt-6 py-3 text-slate-900 font-bold text-xs border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              Full Directory
            </button>
          </div>

          <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold mb-1">Help Desk</h3>
              <p className="text-xs text-slate-400 mb-4 uppercase tracking-tighter">Emergency Support</p>
              <button className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl text-xs shadow-lg hover:bg-slate-100 transition-colors">
                Contact Coordinator
              </button>
            </div>
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, delta: string }> = ({ icon, label, value, delta }) => (
  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-center justify-between mb-3">
      <div className="p-2 bg-slate-50 rounded-xl">{icon}</div>
      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-lg">{delta}</span>
    </div>
    <p className="text-2xl font-black text-slate-900 tracking-tight">{value}</p>
    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{label}</p>
  </div>
);

const NewsItem: React.FC<{ title: string, excerpt: string, date: string, image: string }> = ({ title, excerpt, date, image }) => (
  <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all cursor-pointer">
    <div className="relative h-40 overflow-hidden">
      <img src={image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={title} />
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded text-[8px] font-black text-slate-900 uppercase tracking-widest">
        {date}
      </div>
    </div>
    <div className="p-4">
      <h4 className="font-bold text-slate-900 text-lg mb-1 group-hover:text-blue-600 transition-colors">{title}</h4>
      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{excerpt}</p>
    </div>
  </div>
);

const LeaderItem: React.FC<{ name: string, role: string, lga: string }> = ({ name, role, lga }) => (
  <div className="flex items-center gap-3 hover:bg-slate-50 p-2 -mx-2 rounded-xl transition-colors">
    <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center font-bold text-white text-xs">
      {name.split(' ').map(n => n[0]).join('')}
    </div>
    <div>
      <p className="text-sm font-bold text-slate-900 leading-tight">{name}</p>
      <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{role} • {lga}</p>
    </div>
  </div>
);

export default Dashboard;
