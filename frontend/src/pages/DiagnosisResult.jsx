import React from "react";
import { useLocation } from "react-router-dom";

function DiagnosisResult() {
  const location = useLocation();
  const job = location.state;

  return (
    <div>
      <h2>Diagnosis Result</h2>

      <p><b>Issue:</b> {job.aiResult.issue}</p>
      <p><b>Severity:</b> {job.aiResult.severity}</p>
      <p>
        <b>Cost:</b> ₹{job.aiResult.priceRange[0]} - ₹{job.aiResult.priceRange[1]}
      </p>
    </div>
  );
}

export default DiagnosisResult;
