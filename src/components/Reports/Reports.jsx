import React, { useEffect, useState } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Download, TrendingUp, Filter, Share2, BarChart3, Activity } from "lucide-react";
import { getPlatformDistribution } from "../../Api/reportsApi";
import { getCampaigns } from "../../Api/campaignsApi";
import toast from 'react-hot-toast';

const COLORS = ['#6366f1', '#a855f7', '#94a3b8']; 

const Reports = () => {
  const [platformData, setPlatformData] = useState([
    { name: "Instagram", value: 0 },
    { name: "TikTok", value: 0 },
    { name: "YouTube", value: 0 }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getPlatformDistribution();
        if (data && data.length > 0) {
          setPlatformData(data);
        }
      } catch (error) {
        console.error("Failed to load report data", error);
        toast.error("Error fetching analytics data");
      } finally {
        setTimeout(() => setLoading(false), 800); 
      }
    };
    loadData();
  }, []);

  const handleExport = async () => {
    try {
      const data = await getCampaigns();
      if (!data || data.length === 0) {
        toast.error("No data available for export");
        return;
      }

      const headers = ["Campaign Name", "Platform", "Budget", "Status"];
      const rows = data.map(c => [
        `"${c.name}"`, 
        `"${c.platform}"`, 
        `"${c.budget}"`, 
        `"${c.status}"`
      ]);
      
      let csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n" 
        + rows.map(e => e.join(",")).join("\n");

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `Luminal_Analytics_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Report exported successfully');
    } catch (error) {
      toast.error("Export failed");
    }
  };

  if (loading) return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
      <p className="text-slate-700 font-medium animate-pulse tracking-widest text-xs uppercase">
        Analyzing Analytics...
      </p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 font-['Inter'] antialiased text-slate-900">
      
     
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-lg">
                <BarChart3 className="text-indigo-600" size={24} />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">Performance Reports</h1>
          </div>
          <p className="text-slate-700 text-sm font-medium">Real-time campaign performance and platform distribution</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={16} /> Filter
          </button>
          <button 
            onClick={handleExport}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
      
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest">Platform Split</h3>
            <Activity size={16} className="text-indigo-600" />
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformData}
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4">
            {platformData.map((item, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{backgroundColor: COLORS[i]}}></div>
                  <span className="text-sm font-semibold text-slate-700">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.value} <span className="text-[10px] text-slate-700 font-medium underline underline-offset-4 decoration-indigo-500">Ads</span></span>
              </div>
            ))}
          </div>
        </div>


        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-1">Volume Analysis</h3>
              <p className="text-xs text-slate-700">Total reach across primary channels</p>
            </div>
            <div className="px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
               <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Live Sync</span>
            </div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} 
                  dy={15} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 11}} 
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} 
                />
                <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 0, 0]} barSize={55} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {[
          { label: "Efficiency Score", value: "88.5%", icon: <TrendingUp size={20}/>, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Market Reach", value: "1.2M", icon: <Share2 size={20}/>, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Engagement", value: "4.8%", icon: <Activity size={20}/>, color: "text-emerald-600", bg: "bg-emerald-50" }
        ].map((stat, i) => (
          <div key={i} className="group bg-white border border-slate-100 p-6 rounded-2xl flex items-center justify-between shadow-sm hover:border-indigo-200 transition-all cursor-default">
            <div>
              <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1">{stat.label}</p>
              <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">{stat.value}</h4>
            </div>
            <div className={`${stat.bg} ${stat.color} p-3 rounded-xl transition-transform group-hover:scale-110`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;