import React, { useEffect, useState } from "react";
import { getCampaigns } from "../../Api/campaignsApi";
import { getInfluencers } from "../../Api/influencersApi";
import { 
  Activity, Users, DollarSign, BarChart3, TrendingUp, 
  Clock, CheckCircle2, AlertCircle, UserPlus, 
  ArrowUpRight, Zap, Target
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const engagementData = [
  { day: 'Mon', rate: 25 }, { day: 'Tue', rate: 38 }, { day: 'Wed', rate: 45 },
  { day: 'Thu', rate: 52 }, { day: 'Fri', rate: 68 }, { day: 'Sat', rate: 61 }, { day: 'Sun', rate: 75 },
];

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalInfluencers: 0,
    budgetSpent: 0,
    totalReach: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const [campaigns, allInfluencers] = await Promise.all([
        getCampaigns(),
        getInfluencers()
      ]);

      const activeCount = campaigns.filter(c => c.status === "Active").length;
      const totalInf = allInfluencers.length;
      const totalBudget = campaigns.reduce((sum, c) => sum + (Number(c.budget) || 0), 0);
      const reach = totalInf * 125000; 

      setStats({ 
        activeCampaigns: activeCount, 
        totalInfluencers: totalInf, 
        budgetSpent: totalBudget, 
        totalReach: reach 
      });
    } catch (error) {
      console.error("Dashboard Sync Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    window.addEventListener("storage", fetchStats);
    return () => window.removeEventListener("storage", fetchStats);
  }, []);

  const statConfig = [
    { label: "Active Campaigns", value: stats.activeCampaigns, icon: <Target size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Total Influencers", value: stats.totalInfluencers, icon: <Users size={20} />, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Total Budget", value: `$${(stats.budgetSpent / 1000).toFixed(1)}k`, icon: <DollarSign size={20} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Estimated Reach", value: `${(stats.totalReach / 1000000).toFixed(1)}M`, icon: <Zap size={20} />, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const activities = [
    { id: 1, text: "New influencer joined 'Summer Glow'", time: "2h ago", icon: <UserPlus size={16} />, color: "text-blue-600", bg: "bg-blue-50" },
    { id: 2, text: "Campaign 'Tech Review' reached 50k", time: "5h ago", icon: <TrendingUp size={16} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    { id: 3, text: "Budget milestone achieved", time: "1d ago", icon: <CheckCircle2 size={16} />, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  return (
    <div className="p-6 lg:p-10 bg-[#f8fafc] min-h-screen font-['Inter'] animate-in fade-in duration-500">
      
     
    

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {statConfig.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-default">
            <div className="flex justify-between items-start mb-6">
              <div className={`${item.bg} ${item.color} p-4 rounded-2xl transition-transform group-hover:scale-110`}>{item.icon}</div>
              <ArrowUpRight size={18} className="text-slate-200 group-hover:text-slate-400" />
            </div>
            <p className="text-slate-800 text-[10px] font-black uppercase tracking-[0.15em] mb-1">{item.label}</p>
            <h2 className="text-3xl font-black text-slate-900">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Growth Trajectory</h3>
              <p className="text-slate-600 text-xs font-medium">Average engagement across all active nodes</p>
            </div>
            <select className="bg-slate-50 border-none text-[11px] font-bold text-slate-600 rounded-xl px-4 py-2 outline-none cursor-pointer hover:bg-slate-100 transition-colors">
                <option>WEEKLY VIEW</option>
                <option>MONTHLY VIEW</option>
            </select>
          </div>

          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 11, fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'gray', fontSize: 11}} tickFormatter={(val) => `${val}%`} />
                <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                    cursor={{ stroke: '#6366f1', strokeWidth: 2, strokeDasharray: '5 5' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={4} fill="url(#colorRate)" dot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 3 }} activeDot={{ r: 8, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Activity */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-200 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          
          <h3 className="text-lg font-black mb-10 flex items-center gap-3 relative z-10">
            <Activity className="text-indigo-400" size={20} />
            Live Logs
          </h3>
          
          <div className="space-y-6 relative z-10">
            {activities.map((activity) => (
              <div key={activity.id} className="flex gap-4 group">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/20 transition-colors`}>
                  {activity.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-200 leading-tight group-hover:text-white transition-colors">{activity.text}</p>
                  <p className="text-[10px] text-slate-500 font-black mt-2 uppercase tracking-widest">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-12 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-indigo-900/40 active:scale-95">
             View Full Audit Trail
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;