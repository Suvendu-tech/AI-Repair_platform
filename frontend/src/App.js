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
        <Route path="/" element={<Navigate to="/upload" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/upload" element={<UploadIssue />} />
        <Route path="/result" element={<DiagnosisResult />} />
      </Routes>
    </Router>
  );
}

export default App;