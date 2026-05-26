import React from "react";
import CreateCampaign from "./components/CreateCampaign.js";
import CampaignList from "./components/CampaignList.js";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      <CreateCampaign />
      
      <div className="divider"></div>
      
      <CampaignList />
    </div>
  );
}

export default App;