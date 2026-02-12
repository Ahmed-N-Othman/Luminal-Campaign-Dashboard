import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getCampaigns } from "../../Api/campaignsApi";
import { useNavigate } from "react-router-dom";
import { Plus, Target, Wallet, BarChart2, ChevronRight, Loader2 } from "lucide-react";

const Campaigns = () => {
  const navigate = useNavigate();
  const { data: campaigns = [], isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: getCampaigns,
  });

  if (isLoading) {
    return (
      <div className="min-height-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-[#2563eb] animate-spin" />
        <p className="text-slate-500 font-medium">Loading campaigns...</p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 bg-[#f8fafc] min-h-screen font-['Inter']">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Campaigns</h1>
          <p className="text-slate-500 text-sm font-medium">Manage and monitor your active marketing campaigns.</p>
        </div>
        <button
          onClick={() => navigate("/dashboard/campaigns/createcampaign")}
          className="flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          <Plus size={20} />
          Create Campaign
        </button>
      </div>

      {/* Campaigns Grid */}
      {campaigns.length === 0 ? (
        <div className="bg-white rounded-3xl p-20 border border-dashed border-slate-200 flex flex-col items-center">
           <Target className="text-slate-200 mb-4" size={48} />
           <p className="text-slate-400 font-medium">No campaigns found yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
};

// Sub-component: CampaignCard بتصميم Flat عصري
const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();

  // تنسيق الحالة (Status)
  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Pending: "bg-amber-50 text-amber-600 border-amber-100",
    Completed: "bg-blue-50 text-blue-600 border-blue-100",
  };

  return (
    <div
      onClick={() => navigate(`/dashboard/campaigns/${campaign.id}`)}
      className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 cursor-pointer relative overflow-hidden"
    >
      {/* Status Badge */}
      <div className="flex justify-between items-start mb-6">
        <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${statusStyles[campaign.status] || "bg-slate-50 text-slate-600"}`}>
          {campaign.status}
        </span>
        <ChevronRight className="text-slate-300 group-hover:text-[#2563eb] transition-colors" size={20} />
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-6 group-hover:text-[#2563eb] transition-colors line-clamp-1">
        {campaign.name}
      </h3>

      <div className="space-y-4">
        {/* Budget Item */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Wallet size={16} />
            <span>Budget</span>
          </div>
          <span className="font-bold text-slate-700">${Number(campaign.budget).toLocaleString()}</span>
        </div>

        {/* Spent Item */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <BarChart2 size={16} />
            <span>Actual Spent</span>
          </div>
          <span className="font-bold text-slate-900">${Number(campaign.spent).toLocaleString()}</span>
        </div>

        {/* Progress Bar (اختياري لزيادة الشكل الجمالي) */}
        <div className="pt-2">
          <div className="w-full bg-slate-50 h-1.5 rounded-full overflow-hidden">
             <div 
               className="bg-[#2563eb] h-full transition-all duration-500" 
               style={{ width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%` }}
             ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;