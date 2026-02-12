import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCampaigns, updateCampaign } from "../../Api/campaignsApi";
import styles from "../EditCampaigns/EditCampaigns.module.css";

const EditCampaign = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    budget: "",
    status: "Active",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      const campaigns = await getCampaigns();
      const found = campaigns.find((c) => c.id === Number(id));

      if (!found) {
        navigate("/dashboard/campaigns");
        return;
      }

      setForm({
        name: found.name,
        budget: found.budget,
        status: found.status,
      });
      setLoading(false);
    };

    fetchCampaign();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedCampaign = {
      id: Number(id),
      name: form.name,
      budget: Number(form.budget),
      status: form.status,
    };

    await updateCampaign(updatedCampaign);
    navigate(`/dashboard/campaigns/${id}`);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Edit Campaign</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label>Campaign Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label>Budget</label>
          <input
            type="number"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label>Status</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
          <button type="submit" className={styles.primaryBtn}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCampaign;
