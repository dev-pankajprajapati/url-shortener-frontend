import { useEffect, useState } from "react";
import api from "../api/axios";

import Navbar from "../components/Navbar";
import AnalyticsCard from "../components/AnalyticsCard";
import CreateUrlForm from "../components/CreateUrlForm";
import UrlTable from "../components/UrlTable";

function Dashboard() {

  const [dashboard, setDashboard] = useState({
    totalUrls: 0,
    totalClicks: 0
  });

  const [urls, setUrls] = useState([]);

  const loadDashboard = async () => {
    const res = await api.get("/api/dashboard");
    setDashboard(res.data);
  };

  const loadUrls = async () => {
    const res = await api.get("/api/url/my-urls");
    setUrls(res.data);
  };

  const refresh = () => {
    loadDashboard();
    loadUrls();
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">

      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome to Shortify 🚀
          </h1>
          <p className="text-gray-300 mt-2">
            Manage and track your shortened links
          </p>
        </div>

        {/* Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <AnalyticsCard title="Total URLs" value={dashboard.totalUrls} />
          <AnalyticsCard title="Total Clicks" value={dashboard.totalClicks} />
        </div>

        {/* Create URL */}
        <CreateUrlForm refreshUrls={refresh} />

        {/* Table */}
        <div className="mt-8">
          <UrlTable urls={urls} refreshUrls={refresh} />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;