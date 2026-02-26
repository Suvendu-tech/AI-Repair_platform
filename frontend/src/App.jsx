import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UploadIssue from "./pages/UploadIssue";
import DiagnosisResult from "./pages/DiagnosisResult";

import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/upload" element={<UploadIssue />} />
          <Route path="/result" element={<DiagnosisResult />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
