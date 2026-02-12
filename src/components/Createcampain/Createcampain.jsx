import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCampaign } from "../../Api/campaignsApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import styles from "../Createcampain/createcampain.module.css";
// ضيف دول للشكل الجمالي لو حبيت
import { ChevronRight, ChevronLeft, Save } from "lucide-react";

const Createcampaign = () => {
  // 1. حالة الخطوة الحالية
  const [step, setStep] = useState(1);
  
  // 2. تجميع البيانات في State واحدة عشان الـ Brief طالب تفاصيل أكتر
  const [formData, setFormData] = useState({
    name: "",
    client: "",   // مطلوب في Step 1
    budget: "",   // مطلوب في Step 2
    startDate: "", // مطلوب في Step 2
    endDate: "",   // مطلوب في Step 2
    platform: "Instagram", // مطلوب في Step 3
    deliverables: "",      // مطلوب في Step 3
    status: "Active"
  });

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createCampaign,
    onSuccess: () => {
      toast.success("Campaign created successfully!");
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      navigate("/dashboard/campaigns");
    },
    onError: () => {
      toast.error("Something went wrong!");
    },
  });

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    // إرسال البيانات كاملة للـ API بتاعك
    mutation.mutate(formData);
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Progress Indicator */}
        <div className="flex justify-between mb-8 px-4">
            <span className={`text-xs font-bold ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>1. Info</span>
            <span className={`text-xs font-bold ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>2. Budget</span>
            <span className={`text-xs font-bold ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>3. Details</span>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          
          {/* STEP 1: Campaign Name & Client */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="font-bold text-lg">Step 1: Basic Info</h3>
              <div className={styles.field}>
                <label>Campaign Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className={styles.field}>
                <label>Client Name</label>
                <input
                  type="text"
                  placeholder="e.g. Oudy"
                  value={formData.client}
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                  required
                />
              </div>
              <button type="button" onClick={handleNext} className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold">Next Step</button>
            </div>
          )}

          {/* STEP 2: Budget & Date Range */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="font-bold text-lg">Step 2: Budget & Time</h3>
              <div className={styles.field}>
                <label>Budget ($)</label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <div className={styles.field}>
                    <label>Start Date</label>
                    <input type="date" onChange={(e) => setFormData({...formData, startDate: e.target.value})} />
                  </div>
                  <div className={styles.field}>
                    <label>End Date</label>
                    <input type="date" onChange={(e) => setFormData({...formData, endDate: e.target.value})} />
                  </div>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={handleBack} className="flex-1 bg-gray-100 p-3 rounded-lg">Back</button>
                <button type="button" onClick={handleNext} className="flex-1 bg-blue-600 text-white p-3 rounded-lg">Next</button>
              </div>
            </div>
          )}

          {/* STEP 3: Platform & Deliverables */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h3 className="font-bold text-lg">Step 3: Platform Details</h3>
              <div className={styles.field}>
                <label>Primary Platform</label>
                <select value={formData.platform} onChange={(e) => setFormData({...formData, platform: e.target.value})}>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                </select>
              </div>
              <div className={styles.field}>
                <label>Deliverables (e.g. 2 Reels, 1 Story)</label>
                <textarea 
                   className="w-full bg-slate-50 border p-3 rounded-xl"
                   onChange={(e) => setFormData({...formData, deliverables: e.target.value})}
                />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={handleBack} className="flex-1 bg-gray-100 p-3 rounded-lg">Back</button>
                <button type="submit" disabled={mutation.isLoading} className="flex-1 bg-green-600 text-white p-3 rounded-lg font-bold">
                   {mutation.isLoading ? "Creating..." : "Finish & Launch"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Createcampaign;