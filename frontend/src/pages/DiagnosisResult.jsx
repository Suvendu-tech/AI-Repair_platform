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
  <div className="min-h-screen bg-gray-100 flex justify-center items-center">

    <div className="bg-white shadow-xl rounded-xl p-6 max-w-md w-full">

      <h2 className="text-2xl font-bold text-center mb-6">
        Diagnosis Result
      </h2>

      

      <img
        src={`http://localhost:5000${job.imageUrl}`}
        alt="device"
        className="w-full max-w-md mx-auto h-auto object-contain rounded-lg border shadow"
      />
      <p>
  <strong>Issue:</strong> {job?.aiResult?.issue}
</p>

<p>
  <strong>Severity:</strong> {job?.aiResult?.severity}
</p>

<p>
  <strong>Estimated Cost:</strong>
  ₹{job?.aiResult?.priceRange?.[0]} – ₹{job?.aiResult?.priceRange?.[1]}
</p>

      <p className="text-green-600 font-semibold">
        Status: Uploaded Successfully
      </p>

    </div>

  </div>
);
}
