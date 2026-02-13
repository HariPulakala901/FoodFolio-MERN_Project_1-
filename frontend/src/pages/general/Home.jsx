import React, { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './Home.css'
import { FaHome, FaBookmark, FaHeart, FaRegCommentDots, FaSave, FaArrowLeft, FaShare } from 'react-icons/fa'

const Home = () => {
  const navigate = useNavigate()
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [videos, setVideos] = useState([])
  const [videoErrors, setVideoErrors] = useState({})
  const containerRef = useRef(null)
  const videoRefs = useRef([])
  const [likeAnimation, setLikeAnimation] = useState(false);
  const [saveAnimation, setSaveAnimation] = useState(false);
  const [likedVideos, setLikedVideos] = useState({});
  const [savedVideos, setSavedVideos] = useState({});
  const [likesCount, setLikesCount] = useState({});
  const [savesCount, setSavesCount] = useState({});


  useEffect(() => {
    document.body.classList.add('video-feed-page')
    return () => {
      document.body.classList.remove('video-feed-page')
    }
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let isScrolling = false
    let scrollTimeout

    const handleScroll = () => {
      if (isScrolling) return
      isScrolling = true
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        const newIndex = Math.round(container.scrollTop / window.innerHeight)
        if (newIndex !== currentVideoIndex && newIndex >= 0 && newIndex < videos.length) {
          setCurrentVideoIndex(newIndex)
          videoRefs.current.forEach(video => video?.pause())
          videoRefs.current[newIndex]?.play()
          setIsPlaying(true)
        }
        isScrolling = false
      }, 100)
    }

    container.addEventListener('scroll', handleScroll)
    return () => {
      container.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [currentVideoIndex, videos.length])

  useEffect(() => {
    axios.get("http://localhost:3000/api/food",{withCredentials: true})
      .then(response => response.data?.fooditems && setVideos(response.data.fooditems))
      .catch(() => console.log('Using mock data'))
  }, [])

  const handleVideoClick = () => {
    const currentVideo = videoRefs.current[currentVideoIndex]
    if (currentVideo) {
      if (isPlaying) {
        currentVideo.pause()
        setIsPlaying(false)
      } else {
        currentVideo.play()
        setIsPlaying(true)
      }
    }
  }

  const handleVisitStore = (foodPartnerId) => {
    console.log("Navigating to profile:", foodPartnerId);
    navigate(`/food-partner/profile/${foodPartnerId}`);
  }

  const handleVideoError = (videoId) => {
    setVideoErrors(prev => ({ ...prev, [videoId]: true }))
  }

  const handleVideoLoad = (videoId) => {
    setVideoErrors(prev => {
      const newErrors = { ...prev }
      delete newErrors[videoId]
      return newErrors
    })
  }

  const truncateDescription = (text, maxLength = 120) => {
    return text.length <= maxLength ? text : text.substring(0, maxLength) + '...'
  }

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleLikeClick = async (videoId) => {
    const isLiked = !likedVideos[videoId];

    // Optimistic UI update (animation + count change immediately)
    setLikedVideos(prev => ({
      ...prev,
      [videoId]: isLiked
    }));
    setLikesCount(prevLikes => ({
      ...prevLikes,
      [videoId]: (prevLikes[videoId] || 0) + (isLiked ? 1 : -1)
    }));
    setLikeAnimation(true);
    setTimeout(() => setLikeAnimation(false), 500);

    try {
      // Send request to backend
      await axios.post("http://localhost:3000/api/food/like", {
        foodid: videoId
      }, { withCredentials: true });
    } catch (err) {
      console.error("Error liking food:", err);

      // ❌ Rollback UI if API fails
      setLikedVideos(prev => ({
        ...prev,
        [videoId]: !isLiked
      }));
      setLikesCount(prevLikes => ({
        ...prevLikes,
        [videoId]: (prevLikes[videoId] || 0) + (isLiked ? -1 : 1)
      }));
    }
  };


  const handleSaveClick = async (videoId) => {
    const isSaved = !savedVideos[videoId];

    // Optimistic update
    setSavedVideos(prev => ({
      ...prev,
      [videoId]: isSaved
    }));

    // Update save count
    setSavesCount(prevSaves => ({
      ...prevSaves,
      [videoId]: (prevSaves[videoId] || 0) + (isSaved ? 1 : -1)
    }));
    setSaveAnimation(true);
    setTimeout(() => setSaveAnimation(false), 500);

    try {
      await axios.post("http://localhost:3000/api/food/save", {
        foodid: videoId
      }, { withCredentials: true });
    } catch (err) {
      console.error("Error saving food:", err);

      // ❌ Rollback if API fails
      setSavedVideos(prev => ({
        ...prev,
        [videoId]: !isSaved
      }));
      setSavesCount(prevSaves => ({
        ...prevSaves,
        [videoId]: (prevSaves[videoId] || 0) + (isSaved ? -1 : 1)
      }));
    }
  };



  return (
  <div className="video-feed-container" ref={containerRef}>

    {/* ✅ EMPTY STATE (shown when no videos exist) */}
  {videos.length === 0 && (
      <div
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "40vh",
          opacity: 0.8
        }}
      >
        <h2>No food videos yet 🍽️</h2>
        <p>Ask a food partner to upload one</p>
      </div>
    )}

    {/* ✅ VIDEO FEED */}
    {videos.map((video, index) => (
      <div key={video._id} className="video-item">
        <button className="arrow-button" onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>

        <video
          ref={el => videoRefs.current[index] = el}
          className="video-player"
          src={video.video}
          loop
          muted
          autoPlay={index === 0}
          onClick={handleVideoClick}
          playsInline
          onError={() => handleVideoError(video._id)}
          onLoadedData={() => handleVideoLoad(video._id)}
          onCanPlay={() => handleVideoLoad(video._id)}
        />

        {videoErrors[video._id] && (
          <div className="video-error-fallback">
            <div className="error-icon">📹</div>
            <p>Video unavailable</p>
          </div>
        )}

        <div className="video-overlay">
          <div className="video-content">
            <div className="video-description">
              {truncateDescription(video.description)}
            </div>
            <button
              className="visit-store-btn"
              onClick={() => handleVisitStore(video.foodpartner?._id)}
            >
              Visit Store
            </button>
          </div>
        </div>

        <div className="floating-buttons">
          <div className="like-container">
            <button
              className={`action-btn like-btn ${
                likedVideos[video._id] ? "liked" : ""
              } ${likeAnimation ? "animate" : ""}`}
              onClick={() => handleLikeClick(video._id)}
            >
              <FaHeart />
            </button>
            <span className="like-count">
              {likesCount[video._id] || 0}
            </span>
          </div>

          <button className="action-btn">
            <FaRegCommentDots />
          </button>

          <button className="action-btn">
            <FaShare />
          </button>

          <div className="save-container">
            <button
              className={`action-btn save-btn ${
                savedVideos[video._id] ? "saved" : ""
              } ${saveAnimation ? "animate" : ""}`}
              onClick={() => handleSaveClick(video._id)}
            >
              <FaBookmark />
            </button>
            <span className="save-count">
              {savesCount[video._id] || 0}
            </span>
          </div>
        </div>

        {!isPlaying && currentVideoIndex === index && (
          <div className="play-pause-indicator" onClick={handleVideoClick}>
            <div className="play-icon">▶</div>
          </div>
        )}
      </div>
    ))}

  </div>
  );
}

export default Home
