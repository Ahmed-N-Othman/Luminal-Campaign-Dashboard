import React from "react";
import { User, Bell, Globe, Save, Trash2, Camera } from "lucide-react";
import toast from 'react-hot-toast';

const Settings = () => {
  const handleSave = () => {
    toast.success("Changes saved successfully!");
  };

  return (
    <div className="p-6 lg:p-10 font-['Inter'] max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">System Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
       
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm text-center">
           
            <div className="relative w-32 h-32 mx-auto mb-6">
              <img 
                src={`https://ui-avatars.com/api/?name=Ahmed+Othman&background=6366f1&color=fff&bold=true`} 
                alt="Profile" 
                className="rounded-full w-full h-full object-cover border-4 border-slate-50 shadow-inner"
              />
              <button className="absolute bottom-0 right-0 p-2.5 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all border-2 border-white">
                <Camera size={16} />
              </button>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">Ahmed Othman</h3>
            <p className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Agency Manager</p>
          </section>

          <section className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
            <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Globe size={16} className="text-indigo-600" /> Regional Settings
            </h4>
            <select className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-500">
              <option>English (US)</option>
              <option>Arabic (EG)</option>
            </select>
          </section>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><User size={20} /></div>
              <h3 className="text-lg font-bold text-slate-900">Personal Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" defaultValue="Ahmed Othman" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Email Address</label>
                <input type="email" defaultValue="ahmed@luminal.com" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
            </div>
          </section>

          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <button onClick={handleSave} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2">
              <Save size={16} /> Save Changes
            </button>
            <button className="flex-1 bg-white border border-red-100 text-red-500 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-red-50 transition-all flex items-center justify-center gap-2">
              <Trash2 size={16} /> Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;