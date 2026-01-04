
import React from 'react';
import { User } from '../../types';
import { MessageSquare, Heart, Share2, Award, Flag } from 'lucide-react';

interface CommunityFeedProps {
  user: User;
}

const CommunityFeed: React.FC<CommunityFeedProps> = ({ user }) => {
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-blue-700">
            {user.name[0]}
          </div>
          <button className="flex-1 bg-slate-50 hover:bg-slate-100 rounded-full text-left px-5 text-slate-500 transition-colors text-sm font-medium">
            Share an update with {user.lga} supporters...
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-hide">
        <button className="text-blue-700 font-bold border-b-2 border-blue-700 px-2 py-1 flex-shrink-0">Trending</button>
        <button className="text-slate-500 font-medium px-2 py-1 flex-shrink-0 hover:text-slate-800 transition-colors">{user.lga} Only</button>
        <button className="text-slate-500 font-medium px-2 py-1 flex-shrink-0 hover:text-slate-800 transition-colors">Foundation News</button>
        <button className="text-slate-500 font-medium px-2 py-1 flex-shrink-0 hover:text-slate-800 transition-colors">Success Stories</button>
      </div>

      <ForumPost 
        author="Mohammed Adamu"
        role="Ward Coordinator"
        ward="LUGGERE"
        time="3 hours ago"
        content="Our recent meeting in Yola North was a huge success. We've registered over 500 new supporters this week alone! Together we are stronger. #AdamawaStrong #SupportFoundation"
        likes={154}
        comments={28}
        isVerified
      />

      <ForumPost 
        author="Blessing Johnson"
        role="Active Supporter"
        ward="MUCHALLA"
        time="5 hours ago"
        content="Just received the foundation's educational support materials for our local primary school. The kids were so happy! Thank you Active Supporters!"
        likes={89}
        comments={12}
        image="https://picsum.photos/seed/schoolkids/800/500"
      />
    </div>
  );
};

const ForumPost: React.FC<{
  author: string, 
  role: string, 
  ward: string, 
  time: string, 
  content: string, 
  likes: number, 
  comments: number,
  isVerified?: boolean,
  image?: string
}> = ({ author, role, ward, time, content, likes, comments, isVerified, image }) => (
  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-slate-400">
            {author[0]}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h4 className="font-bold text-slate-800">{author}</h4>
              {isVerified && <Award className="w-4 h-4 text-blue-500" />}
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{role} • {ward}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-400 font-medium">{time}</p>
          <button className="p-1 hover:bg-slate-50 rounded"><MoreVertical className="w-4 h-4 text-slate-400" /></button>
        </div>
      </div>
      <p className="text-slate-700 leading-relaxed mb-4">{content}</p>
      {image && <img src={image} className="w-full h-64 object-cover rounded-lg mb-4" alt="" />}
      
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-slate-500 hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
            <span className="text-sm font-bold">{likes}</span>
          </button>
          <button className="flex items-center gap-2 text-slate-500 hover:text-blue-500 transition-colors">
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-bold">{comments}</span>
          </button>
          <button className="flex items-center gap-2 text-slate-500 hover:text-green-500 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
        <button className="text-slate-300 hover:text-slate-500">
          <Flag className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

const MoreVertical = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
);

export default CommunityFeed;
