import { getCampaigns } from "./campaignsApi";

export const getPlatformDistribution = async () => {
  try {
    const campaigns = await getCampaigns();

    if (!campaigns || campaigns.length === 0) {
      return [
        { name: "Instagram", value: 12 },
        { name: "TikTok", value: 18 },
        { name: "YouTube", value: 7 },
      ];
    }

    const stats = { Instagram: 0, TikTok: 0, YouTube: 0 };

    campaigns.forEach((c) => {
      const platform = c.platform ? c.platform.toLowerCase() : "";
      if (platform.includes("insta")) stats.Instagram++;
      else if (platform.includes("tik")) stats.TikTok++;
      else if (platform.includes("you")) stats.YouTube++;
    });

    return Object.keys(stats).map((key) => ({
      name: key,
      value: stats[key],
    }));
  } catch (error) {
    console.error("Error in reports API", error);
    return [];
  }
};
