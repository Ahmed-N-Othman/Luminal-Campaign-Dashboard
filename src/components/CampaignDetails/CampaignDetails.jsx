import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCampaigns, deleteCampaign, addInfluencerToCampaign } from "../../Api/campaignsApi";
import { ArrowLeft, Edit2, Trash2, Plus, X, Users, Target, ShieldAlert } from "lucide-react";

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newInfluencer, setNewInfluencer] = useState({ name: "", handle: "" });

  
  const user = JSON.parse(localStorage.getItem("luminalUser"));
  const isManager = user?.role === "manager";

  useEffect(() => {
    const fetchCampaign = async () => {
      const campaigns = await getCampaigns();
      const found = campaigns.find((c) => c.id === Number(id));
      setCampaign(found);
      setLoading(false);
    };
    fetchCampaign();
  }, [id]);

  const handleDelete = async () => {
    {
      await deleteCampaign(Number(id));
      navigate("/dashboard/campaigns");
    }
  };

  const handleAddInfluencer = async () => {
    if (!newInfluencer.name.trim() || !newInfluencer.handle.trim()) return;
    const influencer = { id: Date.now(), ...newInfluencer };
    await addInfluencerToCampaign(Number(id), influencer);
    const campaigns = await getCampaigns();
    setCampaign(campaigns.find((c) => c.id === Number(id)));
    setNewInfluencer({ name: "", handle: "" });
    setShowModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] grid place-items-center">
        <div className="flex items-center gap-3 text-slate-400">
          <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading campaign details...</span>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-slate-400 text-sm">
        Campaign not found.
      </div>
    );
  }

  const spentPercentage = Math.min((campaign.spent / campaign.budget) * 100, 100);
  const isOverBudget = spentPercentage > 100;

  return (
    <div className="min-h-screen bg-slate-50/40 pb-20">
      <div className="max-w-5xl mx-auto px-5 md:px-8 lg:px-12 pt-10">
        
     

        <div className="flex items-center justify-between mb-10">
          <button
            onClick={() => navigate("/dashboard/campaigns")}
            className="group flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-700 bg-white border border-slate-200 hover:border-indigo-300 rounded-xl hover:shadow-sm transition-all duration-200"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Campaigns
          </button>

          {isManager && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(`/dashboard/campaigns/${id}/edit`)}
                className="p-2.5 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                title="Edit campaign"
              >
                <Edit2 size={16} />
              </button>
              <button
                onClick={handleDelete}
                className="p-2.5 rounded-xl text-slate-500 hover:text-red-600 hover:bg-white border border-transparent hover:border-slate-200 transition-all"
                title="Delete campaign"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-4 flex-wrap mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              {campaign.name}
            </h1>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                campaign.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
              }`}
            >
              {campaign.status}
            </span>
          </div>
          
          <div className="flex items-start gap-3 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Target size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Campaign Goal</p>
              <p className="text-slate-700 font-medium">
                {campaign.goal || "Increase brand awareness and engagement across social platforms."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Total Budget</p>
            <p className="text-2xl font-bold text-slate-900">${Number(campaign.budget).toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Actual Spend</p>
            <p className="text-2xl font-bold text-slate-900">${Number(campaign.spent || 0).toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Budget Utilization</p>
            <div className="relative pt-1">
              <div className="overflow-hidden h-3 bg-slate-100 rounded-full">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${isOverBudget ? "bg-rose-500" : "bg-blue-600"}`}
                  style={{ width: `${spentPercentage}%` }}
                />
              </div>
              <div className="mt-3 flex justify-between text-xs font-bold">
                <span className={isOverBudget ? "text-rose-600" : "text-blue-600"}>{spentPercentage.toFixed(1)}% Spent</span>
                <span className="text-slate-600">${(campaign.budget - campaign.spent).toLocaleString()} Left</span>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2.5">
              <Users size={18} className="text-indigo-600" />
              Assigned Influencers
            </h2>

            {/* زر الإضافة للمدير فقط */}
            {isManager && (
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
              >
                <Plus size={15} />
                Add Influencer
              </button>
            )}
          </div>

          {campaign.influencers.length === 0 ? (
            <div className="py-20 text-center text-slate-400">
              <Users size={40} className="mx-auto mb-4 opacity-10" />
              <p className="text-sm font-medium">No influencers assigned to this campaign</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {campaign.influencers.map((inf) => (
                <div key={inf.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                  <div className="flex items-center gap-4">
                    <img src={`https://ui-avatars.com/api/?name=${inf.name}&background=f1f5f9&color=64748b`} className="w-10 h-10 rounded-full border border-slate-100" alt="" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{inf.name}</p>
                      <p className="text-xs text-slate-500 font-medium">@{inf.handle}</p>
                    </div>
                  </div>

                  {isManager && (
                    <button className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all p-2 rounded-lg hover:bg-rose-50">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="px-8 pt-8 pb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">Assign Influencer</h3>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-full hover:bg-slate-100 text-slate-400"><X size={20} /></button>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Influencer Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-semibold"
                    placeholder="e.g. Sarah Jenkins"
                    value={newInfluencer.name}
                    onChange={(e) => setNewInfluencer({ ...newInfluencer, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">Social Handle</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-semibold"
                    placeholder="e.g. sarah_lifestyle"
                    value={newInfluencer.handle}
                    onChange={(e) => setNewInfluencer({ ...newInfluencer, handle: e.target.value })}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button onClick={() => setShowModal(false)} className="flex-1 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest">Cancel</button>
                  <button onClick={handleAddInfluencer} className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-indigo-100">Add to Campaign</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignDetails;