import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const UploadIssue = () => {
  const navigate = useNavigate();

  const [deviceType, setDeviceType] = useState("fan");
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!file) {
      setError("⚠️ Please select an image file first.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("deviceType", deviceType);
      formData.append("image", file);

      const res = await API.post("/api/jobs", formData);

      navigate("/result", { state: { job: res.data.job } });

    } catch (err) {
      setError("❌ Failed to submit issue. Backend not responding.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-4">
          Upload Device Issue
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Device Dropdown */}
          <div>
            <label className="block font-medium mb-1">
              Select Device Type:
            </label>

            <select
              value={deviceType}
              onChange={(e) => setDeviceType(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="fan">Fan</option>
              <option value="mobile">Mobile</option>
              <option value="mixer">Mixer</option>
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block font-medium mb-1">
              Upload Device Image:
            </label>

            <input
              type="file"
              accept="image/*"
              className="w-full border p-2 rounded"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Analyzing..." : "Submit Issue"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadIssue;