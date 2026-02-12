import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./CampaignCard.module.css";

const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();

  return (
    <div
      className={styles.card}
      onClick={() => navigate(`/dashboard/campaigns/${campaign.id}`)}
    >
      <h3 className={styles.title}>{campaign.name}</h3>

      <div className={styles.row}>
        <span className="text-slate-800">Budget</span>
        <strong>${campaign.budget}</strong>
      </div>

      <div className={styles.row}>
        <span className="text-gray-800">Status</span>
        <strong className={styles.status}>{campaign.status}</strong>
      </div>

      <div className={styles.row}>
        <span className="text-gray-800">Spent</span>
        <strong>${campaign.spent}</strong>
      </div>
    </div>
  );
};

export default CampaignCard;
