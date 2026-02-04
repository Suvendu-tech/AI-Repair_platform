import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadIssue from "./pages/UploadIssue";
import DiagnosisResult from "./pages/DiagnosisResult";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Pages */}
        <Route path="/upload" element={<UploadIssue />} />
        <Route path="/result" element={<DiagnosisResult />} />

        {/* Default Page */}
        <Route path="*" element={<Navigate to="/register" />} />
      </Routes>
    </Router>
  );
}

export default App;