import React from "react";
import { useLocation } from "react-router-dom";

export default function DiagnosisResult() {
  const location = useLocation();
  const job = location.state?.job;

  if (!job) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h2>No result found. Please upload again.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="bg-white shadow p-6 rounded">
        <h2 className="text-xl mb-4">Diagnosis Result</h2>

        <p><b>Device Type:</b> {job.deviceType}</p>
        <p><b>Image:</b></p>
        <img
          src={`http://localhost:5000${job.imageUrl}`}
          alt="device"
          className="w-40 mb-3"
        />

        <p><b>Status:</b> Uploaded Successfully</p>
      </div>
    </div>
  );
}
