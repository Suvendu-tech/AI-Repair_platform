import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    location: "",
    role: "user",
  });

  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/api/auth/register", formData);
      login(res.data.user, res.data.token);
      navigate("/upload");
    } catch {
      setError("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow rounded w-96">
        <h2 className="text-xl mb-4">Register</h2>

        {error && <p className="text-red-500">{error}</p>}

        <input name="name" placeholder="Name" className="border p-2 w-full mb-3" onChange={handleChange} />
        <input name="email" placeholder="Email" className="border p-2 w-full mb-3" onChange={handleChange} />
        <input name="password" placeholder="Password" type="password" className="border p-2 w-full mb-3" onChange={handleChange} />
        <input name="location" placeholder="City" className="border p-2 w-full mb-3" onChange={handleChange} />

        <select name="role" className="border p-2 w-full mb-3" onChange={handleChange}>
          <option value="user">User</option>
          <option value="technician">Technician</option>
        </select>

        <button className="bg-green-600 text-white w-full p-2">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
