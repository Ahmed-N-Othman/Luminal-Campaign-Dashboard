import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getInfluencerById } from "../../Api/influencersApi";
import { getCampaigns } from "../../Api/campaignsApi";
import { ArrowLeft, Instagram, Send, BarChart, Calendar, Link as LinkIcon, CheckCircle } from "lucide-react";

const InfluencerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [influencer, setInfluencer] = useState(null);
  const [assignedCampaigns, setAssignedCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const inf = await getInfluencerById(id);
      const allCampaigns = await getCampaigns();
      
    
      const filtered = allCampaigns.filter(c => 
        c.influencers?.some(person => person.handle === inf?.handle)
      );

      setInfluencer(inf);
      setAssignedCampaigns(filtered);
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="p-20 text-center animate-pulse text-slate-800 uppercase tracking-widest text-[10px]">Loading Profile...</div>;
  if (!influencer) return <div className="p-20 text-center text-slate-400 text-xs">Profile not found.</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 font-['Inter'] antialiased">
      
    
      <button 
        onClick={() => navigate("/dashboard/influencers")}
        className="flex items-center gap-2 text-[10px] font-bold text-slate-400 hover:text-slate-900 uppercase tracking-[0.2em] mb-12 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Directory
      </button>

      
      <div className="flex flex-col md:flex-row justify-between items-start border-b border-slate-100 pb-12 mb-12 gap-8">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-slate-900 flex items-center justify-center text-2xl font-light text-white shadow-xl shadow-slate-200">
            {influencer.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-slate-900">{influencer.name}</h1>
            <p className="text-slate-600 text-sm mt-1 flex items-center gap-1.5">
              @{influencer.handle} • <span className="text-[10px] font-bold uppercase tracking-wider">{influencer.platform}</span>
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none border border-slate-200 px-6 py-2 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-all">
            Contact
          </button>
          <button className="flex-1 md:flex-none bg-slate-900 text-white px-6 py-2 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all">
            Assign to Campaign
          </button>
        </div>
      </div>

 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div className="space-y-1">
          <label className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Audience Size</label>
          <p className="text-xl font-light text-slate-900">{influencer.followers}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Category</label>
          <p className="text-xl font-light text-slate-900">{influencer.category || "Lifestyle"}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em]">Engagement Score</label>
          <div className="flex items-center gap-3">
            <p className="text-xl font-light text-slate-900">4.8%</p>
            <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-bold uppercase">High</span>
          </div>
        </div>
      </div>

      {/* Active Campaigns Section */}
      <section>
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
          <CheckCircle size={14} className="text-slate-700" /> Active participations
        </h3>
        
        {assignedCampaigns.length === 0 ? (
          <div className="border border-dashed border-slate-200 rounded-xl p-12 text-center">
            <p className="text-xs text-slate-700 font-light italic">This influencer is not currently assigned to any campaigns.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {assignedCampaigns.map(camp => (
              <div 
                key={camp.id} 
                onClick={() => navigate(`/dashboard/campaigns/${camp.id}`)}
                className="group border border-slate-100 p-5 rounded-lg hover:border-slate-900 transition-all cursor-pointer flex items-center justify-between"
              >
                <div>
                  <span className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">Campaign</span>
                  <h4 className="text-sm font-medium text-slate-800 group-hover:text-slate-900">{camp.name}</h4>
                </div>
                <div className="h-6 w-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <LinkIcon size={12} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default InfluencerDetails;