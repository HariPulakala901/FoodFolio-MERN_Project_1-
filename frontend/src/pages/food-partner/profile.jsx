


import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./profile.css";

const Profile = () => {
  const { id } = useParams(); // expects a route param /food-partner/profile/:id
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Helper to check for valid Mongo ObjectId (24 hex chars)
  const isValidObjectId = (value) => /^[0-9a-fA-F]{24}$/.test(value);

  useEffect(() => {
    // Defensive check for missing or invalid id
    if (!id || !isValidObjectId(id)) {
      setError("Invalid or missing profile ID in URL.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
      .then((response) => {
        setProfile(response.data.foodpartner);
        setVideos(response.data.foodpartner.fooditems || []);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load profile");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="profile"><p>Loading...</p></div>;
  }

  if (error) {
    return <div className="profile"><p style={{color: "red"}}>{error}</p></div>;
  }

  return (
    <div className="profile">
      {/* Top Card */}
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-pic">
            {/* You can use <img src={profile?.avatarUrl} /> if you have avatar in DB */}
            <div>
              <img className="avatar" src="https://images.unsplash.com/photo-1756990683708-afd38ed20f1f?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt=""></img>
            </div>
          </div>
          <div className="profile-details">
            <h3>{profile?.name || "Name not available"}</h3>
            <p>{profile?.address || "Address not available"}</p>
          </div>
        </div>
        <div className="stats">
          <div className="stat">
            <p>Total Videos Uploaded</p>
            <h4>{videos.length}</h4>
          </div>
          <div className="stat">
            <p>Customers Served</p>
            <h4>{profile?.customersServed || "N/A"}</h4>
          </div>
        </div>
      </div>

      {/* Video Grid */}
      <div className="video-grid">
        {videos.length === 0 ? (
          <p>No videos uploaded yet.</p>
        ) : (
          videos.map((video, i) => (
            <div key={video._id || i}>
              {/* If you have a thumbnail: <img src={video.thumbnailUrl} alt={video.title} /> */}
              <h5>{video.title}</h5>
              <video 
              className="video-box"
              style={{objectFit: "cover", width: "100%", height: "200px"}}
              src={video.video}></video>
              {/* Show other fields if needed */}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;