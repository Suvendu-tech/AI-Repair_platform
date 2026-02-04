import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function UploadIssue() {
  const [deviceType, setDeviceType] = useState("fan");
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  const uploadHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("deviceType", deviceType);
    formData.append("image", image);

    const res = await API.post("/api/jobs", formData);

    navigate("/result", { state: res.data.job });
  };

  return (
    <form onSubmit={uploadHandler}>
      <select onChange={(e) => setDeviceType(e.target.value)}>
        <option value="fan">Fan</option>
        <option value="mobile">Mobile</option>
        <option value="mixer">Mixer</option>
      </select>

      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      <button>Submit Issue</button>
    </form>
  );
}

export default UploadIssue;
