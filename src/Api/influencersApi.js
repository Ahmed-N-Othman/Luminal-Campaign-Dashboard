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
    },
    {
      id: 2,
      name: "Mohamed Ali",
      handle: "m.ali88",
      platform: "TikTok",
      followers: "1.2M",
      category: "Tech",
    },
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
    { ...inf, id: Date.now() },
  ];

  localStorage.setItem("oudy_influencers", JSON.stringify(updatedInfluencers));
  return updatedInfluencers;
};

export const getInfluencerById = async (id) => {
  const all = await getInfluencers();
  return all.find(inf => inf.id === Number(id));
};