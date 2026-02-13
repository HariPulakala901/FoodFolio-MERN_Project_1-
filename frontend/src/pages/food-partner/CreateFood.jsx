import React, { useState, useMemo, useEffect, useRef } from "react";
import axios from "axios";
import "../../styles/create-food.css";
import {useNavigate} from 'react-router-dom'

const CreateFood = () => {
  const [video, setVideo] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef();
  const navigate = useNavigate();

  const videoURL = useMemo(() => (video ? URL.createObjectURL(video) : null), [video]);

  useEffect(() => {
    return () => {
      if (videoURL) URL.revokeObjectURL(videoURL);
    };
  }, [videoURL]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setVideo(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setVideo(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleRemove = () => {
    setVideo(null);
    if (inputRef.current) inputRef.current.value = ""; // reset file input
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('description', description);
    formData.append('video', video);

    const response = await axios.post("http://localhost:3000/api/food", formData, {
      withCredentials: true,
    })

    console.log(response.data);
    navigate("/home");
  };

  return (
    <div className="food-form-container">
      <form className="food-form-card" onSubmit={handleSubmit}>
        <h2>Create Food</h2>
        <p className="form-desc">
          Upload a short video, give it a name, and add a description.
        </p>

        {/* File Upload */}
        <div className="form-group">
          <label htmlFor="videoInput">Food Video</label>
          <div
            className={`custom-dropzone${dragActive ? " drag-active" : ""}`}
            onClick={!video ? handleClick : undefined}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <input
              type="file"
              id="videoInput"
              accept="video/mp4,video/webm,video/ogg"
              ref={inputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            {!video ? (
              <div className="dropzone-content">
                <span className="dropzone-icon">
                  {/* SVG upload icon */}
                  <svg width="36" height="36" fill="none" viewBox="0 0 24 24">
                    <path
                      d="M12 16V4M12 4l-4 4M12 4l4 4"
                      stroke="#253ad3ff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="4"
                      y="16"
                      width="16"
                      height="4"
                      rx="2"
                      fill="#2553d3ff"
                      fillOpacity="0.08"
                    />
                  </svg>
                </span>
                <span className="dropzone-text">
                  Tap to upload or drag and drop
                </span>
                <span className="input-hint">
                  MP4, WEBM, MOV - Up to 1:00min
                </span>
              </div>
            ) : (
              <div className="dropzone-preview">
                <video
                  className="video-preview"
                  src={videoURL}
                  controls
                  width="100%"
                />
                <span className="file-label-text">{video.name}</span>
                <div className="video-actions">
                  <button
                    type="button"
                    className="change-btn"
                    onClick={handleClick}
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={handleRemove}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Food Name */}
        <div className="form-group">
          <label htmlFor="nameInput">Name</label>
          <input
            type="text"
            id="nameInput"
            placeholder="e.g. Spicy Power Wrap"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="videoDescription">Description</label>
          <textarea
            id="videoDescription"
            rows="3"
            placeholder="Write a short description: ingredients, taste, spice level, etc."
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="save-btn">
          Save Food
        </button>
      </form>
    </div>
  );
};

export default CreateFood;
