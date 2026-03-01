import { useState } from 'react';
import { User, Mail, Briefcase, MapPin, Camera, Save, X, Edit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Alex Rivera',
    email: 'alex.rivera@unidesk.ai',
    role: 'Product Designer & Founder',
    location: 'San Francisco, CA',
    bio: 'Building the future of productivity at UniDesk. Passionate about AI, minimal design, and deep work.',
    avatar: 'https://picsum.photos/seed/alex/200/200'
  });

  const [tempProfile, setTempProfile] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...tempProfile });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">User Profile</h2>
        {!isEditing ? (
          <button 
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <Edit2 size={16} /> Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button 
              onClick={handleCancel}
              className="px-4 py-2 text-slate-500 text-sm font-bold hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-md"
            >
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Profile Header/Cover */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6 flex items-end justify-between">
            <div className="relative group">
              <img 
                src={profile.avatar} 
                alt={profile.name} 
                className="w-32 h-32 rounded-3xl border-4 border-white shadow-lg object-cover"
                referrerPolicy="no-referrer"
              />
              {isEditing && (
                <button className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={24} />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    value={tempProfile.name}
                    onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    value={tempProfile.email}
                    onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Role</label>
                  <input 
                    type="text" 
                    value={tempProfile.role}
                    onChange={(e) => setTempProfile({ ...tempProfile, role: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Location</label>
                  <input 
                    type="text" 
                    value={tempProfile.location}
                    onChange={(e) => setTempProfile({ ...tempProfile, location: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Bio</label>
                  <textarea 
                    rows={3}
                    value={tempProfile.bio}
                    onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none resize-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{profile.name}</h3>
                  <p className="text-slate-500 font-medium">{profile.role}</p>
                </div>
                
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{profile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{profile.location}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">About</h4>
                  <p className="text-slate-700 leading-relaxed">
                    {profile.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Account Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-slate-900">Two-Factor Authentication</p>
                <p className="text-xs text-slate-500">Secure your account with 2FA</p>
              </div>
              <div className="w-10 h-5 bg-emerald-500 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div>
                <p className="text-sm font-bold text-slate-900">Email Notifications</p>
                <p className="text-xs text-slate-500">Receive daily briefing via email</p>
              </div>
              <div className="w-10 h-5 bg-slate-200 rounded-full relative">
                <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Connected Apps</h3>
          <div className="space-y-4">
            <ConnectedApp name="Google Workspace" status="Connected" icon="https://www.google.com/favicon.ico" />
            <ConnectedApp name="Slack" status="Connected" icon="https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png" />
            <ConnectedApp name="Zoom" status="Not Connected" icon="https://st1.zoom.us/zoom.ico" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectedApp({ name, status, icon }: { name: string; status: string; icon: string }) {
  return (
    <div className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl">
      <div className="flex items-center gap-3">
        <img src={icon} alt={name} className="w-6 h-6 rounded" referrerPolicy="no-referrer" />
        <p className="text-sm font-bold text-slate-900">{name}</p>
      </div>
      <span className={clsx(
        "text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider",
        status === 'Connected' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
      )}>
        {status}
      </span>
    </div>
  );
}
