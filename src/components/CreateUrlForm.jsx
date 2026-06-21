import { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

function CreateUrlForm({ refreshUrls }) {

  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/url/shorten", {
        originalUrl: url
      });

      setUrl("");
      refreshUrls();

      toast.success("Short URL created 🚀");

    } catch (error) {
      toast.error("Failed to create URL");
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-xl">

      <h2 className="text-2xl font-bold text-white mb-6">
        Create New Short Link
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your long URL..."
          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white"
        />

        <button className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
          Shorten URL
        </button>

      </form>

    </div>
  );
}

export default CreateUrlForm;