import React from "react";
import Hero from "../components/Hero";
import CampaignCard from "../components/CampaignCard";
import CreateCampaign from "../components/CreateCampaign";

function Home({ campaigns, addCampaign, showForm, setShowForm }) {
  return (
    <>
      <Hero onStart={() => setShowForm(true)} />

      {showForm && <CreateCampaign addCampaign={addCampaign} />}

      <div style={{ padding: "20px", display: "flex", flexWrap: "wrap" }}>
        {campaigns.map((c, i) => (
          <CampaignCard key={i} {...c} />
        ))}
      </div>
    </>
  );
}

export default Home;