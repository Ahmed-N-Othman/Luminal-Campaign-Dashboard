import React, { useEffect, useState } from "react";
import { getInfluencers, addInfluencer } from "../../Api/influencersApi";
import { Plus, Search, X, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom"; 

const Influencers = () => {
  const navigate = useNavigate(); 
  const [influencers, setInfluencers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newInf, setNewInf] = useState({
    name: "",
    handle: "",
    platform: "Instagram",
    followers: "",
  });

  useEffect(() => {
    getInfluencers().then(setInfluencers);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addInfluencer(newInf);
    const updated = await getInfluencers();
    setInfluencers(updated);
    setShowModal(false);
    setNewInf({ name: "", handle: "", platform: "Instagram", followers: "" });
  };

  const filtered = influencers.filter(
    (inf) =>
      inf.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inf.handle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 font-['Inter'] antialiased">
     
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-xl font-medium tracking-tight text-slate-900">
            Influencers
          </h1>
          <p className="text-[11px] text-slate-600 mt-1 uppercase tracking-wider font-semibold">
            Directory & Discovery
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors"
              size={14}
            />
            <input
              type="text"
              placeholder="Search by name or handle..."
              className="pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-md focus:outline-none focus:border-slate-900 w-full md:w-64 transition-all bg-transparent"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-[11px] font-bold uppercase tracking-tighter hover:bg-slate-800 transition-all shadow-sm"
          >
            <UserPlus size={14} /> Add New
          </button>
        </div>
      </div>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((inf) => (
          <div
            key={inf.id}
            className="group border border-slate-100 rounded-lg p-5 hover:border-slate-300 transition-all bg-white hover:shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-xs font-bold text-slate-4600 group-hover:bg-slate-900 group-hover:text-white transition-all">
                {inf.name.charAt(0)}
              </div>
              <span className="text-[9px] font-bold text-slate-400 border border-slate-100 px-1.5 py-0.5 rounded uppercase">
                {inf.platform}
              </span>
            </div>

            <h3 className="text-sm font-semibold text-slate-900">{inf.name}</h3>
            <p className="text-[11px] text-slate-600 mt-2 text-lg mb-6">@{inf.handle}</p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-600 uppercase font-bold tracking-tighter">
                  Followers
                </span>
                <span className="text-xs font-medium">{inf.followers}</span>
              </div>
           
              <button
                onClick={() => navigate(`/dashboard/influencers/${inf.id}`)} // التعديل هنا: استخدام دالة navigate
                className="text-[10px] font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase cursor-pointer"
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Minimal Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-white/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-[340px] border border-slate-200 rounded-xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
                New Influencer
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-300 hover:text-slate-900"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAdd} className="space-y-5">
              <div className="space-y-1">
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-slate-200 py-2 text-sm focus:outline-none focus:border-slate-900 transition-all placeholder:text-slate-300"
                  placeholder="Full Name"
                  required
                  onChange={(e) =>
                    setNewInf({ ...newInf, name: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-slate-200 py-2 text-sm focus:outline-none focus:border-slate-900 transition-all placeholder:text-slate-300"
                  placeholder="Social Handle (@...)"
                  required
                  onChange={(e) =>
                    setNewInf({ ...newInf, handle: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select
                  className="bg-transparent border-b border-slate-200 py-2 text-sm focus:outline-none focus:border-slate-900"
                  onChange={(e) =>
                    setNewInf({ ...newInf, platform: e.target.value })
                  }
                >
                  <option>Instagram</option>
                  <option>TikTok</option>
                  <option>YouTube</option>
                </select>
                <input
                  type="text"
                  className="bg-transparent border-b border-slate-200 py-2 text-sm focus:outline-none focus:border-slate-900 placeholder:text-slate-300"
                  placeholder="Followers (e.g. 10K)"
                  onChange={(e) =>
                    setNewInf({ ...newInf, followers: e.target.value })
                  }
                />
              </div>
              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-3 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all mt-4"
              >
                Save Member
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Influencers;