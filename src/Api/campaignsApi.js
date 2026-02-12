const STORAGE_KEY = "campaigns_data";

// تعديل البيانات الافتراضية لتكون مطابقة لمقاييس البريف (Goal, Budget, Spent)
const defaultCampaigns = [
  {
    id: 1,
    name: "Oudy Summer Glow",
    client: "Oudy",
    platform: "Instagram",
    budget: 5000,
    spent: 1250,
    status: "Active",
    goal: "Increase brand awareness for the new summer perfume line.",
    influencers: [
      { id: 101, name: "Sarah Ahmed", handle: "sarah_ahmed" }
    ],
  },
  {
    id: 2,
    name: "Tech Review 2024",
    client: "Luminal",
    platform: "TikTok",
    budget: 3000,
    spent: 3000,
    status: "Completed",
    goal: "Showcase the dashboard features to B2B clients.",
    influencers: [],
  },
  {
    id: 3,
    name: "Lifestyle Branding",
    client: "Z-Fashion",
    platform: "Youtube",
    budget: 8000,
    spent: 4500,
    status: "Active",
    goal: "Drive 10k clicks to the main website.",
    influencers: [],
  },
];

const getStoredCampaigns = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : defaultCampaigns;
};

const saveCampaigns = (campaigns) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
};

// --- Campaigns APIs ---

export const getCampaigns = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getStoredCampaigns());
    }, 300);
  });
};

export const createCampaign = async (newCampaign) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const campaigns = getStoredCampaigns();
      const newItem = {
        ...newCampaign,
        id: Date.now(),
        influencers: [],
        spent: 0,
        // تأكد من وجود goal افتراضي لو المستخدم نسي يضيفه
        goal: newCampaign.goal || "New marketing campaign objective.",
      };
      const updated = [...campaigns, newItem];
      saveCampaigns(updated);
      resolve(newItem);
    }, 300);
  });
};

export const addInfluencerToCampaign = async (campaignId, influencer) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const campaigns = getStoredCampaigns();
      const updated = campaigns.map((c) =>
        c.id === campaignId
          ? { ...c, influencers: [...c.influencers, influencer] }
          : c,
      );
      saveCampaigns(updated);
      resolve(updated);
    }, 300);
  });
};

export const updateCampaign = async (updatedCampaign) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const campaigns = getStoredCampaigns();
      const updated = campaigns.map((c) =>
        c.id === updatedCampaign.id
          ? { ...c, ...updatedCampaign }
          : c,
      );
      saveCampaigns(updated);
      resolve(updatedCampaign);
    }, 300);
  });
};

export const deleteCampaign = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const campaigns = getStoredCampaigns();
      const updated = campaigns.filter((c) => c.id !== id);
      saveCampaigns(updated);
      resolve(true);
    }, 300);
  });
};

// --- Influencers APIs ---

const getStoredInfluencers = () => {
  const stored = localStorage.getItem("oudy_influencers");
  if (stored) return JSON.parse(stored);

  const initialData = [
    {
      id: 1,
      name: "Sarah Ahmed",
      handle: "sarah_ahmed",
      platform: "Instagram",
      followers: "250K",
      category: "Fashion",
      status: "Active"
    },
    {
      id: 2,
      name: "Mohamed Ali",
      handle: "m.ali88",
      platform: "TikTok",
      followers: "1.2M",
      category: "Tech",
      status: "Active"
    },
    {
      id: 3,
      name: "Laila Hany",
      handle: "laila_vlogs",
      platform: "Youtube",
      followers: "500K",
      category: "Lifestyle",
      status: "Pending"
    }
  ];
  localStorage.setItem("oudy_influencers", JSON.stringify(initialData));
  return initialData;
};

export const getInfluencers = async () => {
  return getStoredInfluencers();
};

export const addInfluencer = async (inf) => {
  const currentInfluencers = getStoredInfluencers();
  const updatedInfluencers = [
    ...currentInfluencers,
    { ...inf, id: Date.now(), status: "Active" },
  ];

  localStorage.setItem("oudy_influencers", JSON.stringify(updatedInfluencers));
  return updatedInfluencers;
};

export const getInfluencerById = async (id) => {
  const all = await getInfluencers();
  return all.find(inf => inf.id === Number(id));
};