import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import "./AuthChoice.css";

const AuthChoice = () => {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const particlesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating particles animation
      particlesRef.current.forEach((particle, i) => {
        if (particle) {
          gsap.to(particle, {
            y: "random(-30, 30)",
            x: "random(-30, 30)",
            scale: "random(0.8, 1.2)",
            duration: "random(4, 6)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.3,
          });
        }
      });

      // Entry animations timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      // Logo animation
      if (logoRef.current) {
        gsap.set(logoRef.current, { opacity: 0, scale: 0, rotation: 360 });
        tl.to(logoRef.current, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(2)",
        });
      }

      // Title and subtitle animation
      if (titleRef.current && subtitleRef.current) {
        gsap.set([titleRef.current, subtitleRef.current], { opacity: 0, y: 30 });
        tl.to([titleRef.current, subtitleRef.current], {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 0.6,
        }, "-=0.3");
      }

      // Cards animation
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.set(validCards, { opacity: 0, x: -50 });
        tl.to(validCards, {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.5,
        }, "-=0.2");
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCardPress = (index) => {
    if (cardsRef.current[index]) {
      gsap.to(cardsRef.current[index], {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }
  };

  return (
    <div className="app-auth-wrapper" ref={containerRef}>
      {/* Animated particles */}
      <div className="particles-container">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`particle particle-${i + 1}`}
            ref={el => particlesRef.current[i] = el}
          />
        ))}
      </div>

      <div className="app-auth-content">
        {/* Logo */}
        <div className="app-logo" ref={logoRef}>
          <div className="logo-bg">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                fill="white"
                fillOpacity="0.9"
              />
              <path
                d="M2 17L12 22L22 17M2 12L12 17L22 12"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="app-title-wrapper">
          <h1 className="app-title" ref={titleRef}>
            Welcome to <span className="brand-name">FoodFolio</span>
          </h1>
          <p className="app-subtitle" ref={subtitleRef}>
            Choose how you want to continue
          </p>
        </div>

        {/* Navigation Cards */}
        <div className="app-nav-container">
          {/* Login Section */}
          <div className="section-label">Sign in to your account</div>
          
          <Link
            to="/user/login"
            className="app-nav-button primary-button"
            ref={el => cardsRef.current[0] = el}
            onClick={() => handleCardPress(0)}
          >
            <div className="button-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className="button-content">
              <span className="button-title">User Login</span>
              <span className="button-desc">Access your account</span>
            </div>
            <div className="button-chevron">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </Link>

          <Link
            to="/food-partner/login"
            className="app-nav-button secondary-button"
            ref={el => cardsRef.current[1] = el}
            onClick={() => handleCardPress(1)}
          >
            <div className="button-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div className="button-content">
              <span className="button-title">Partner Login</span>
              <span className="button-desc">Manage your restaurant</span>
            </div>
            <div className="button-chevron">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </Link>

          {/* Divider */}
          <div className="section-divider" ref={el => cardsRef.current[2] = el}>
            <span>or create new account</span>
          </div>

          {/* Registration Section */}
          <Link
            to="/user/register"
            className="app-nav-button outline-button"
            ref={el => cardsRef.current[3] = el}
            onClick={() => handleCardPress(3)}
          >
            <div className="button-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
            <div className="button-content">
              <span className="button-title">User Sign Up</span>
              <span className="button-desc">Create a new account</span>
            </div>
            <div className="button-chevron">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </Link>

          <Link
            to="/food-partner/register"
            className="app-nav-button outline-button"
            ref={el => cardsRef.current[4] = el}
            onClick={() => handleCardPress(4)}
          >
            <div className="button-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>
            <div className="button-content">
              <span className="button-title">Partner Sign Up</span>
              <span className="button-desc">List your restaurant</span>
            </div>
            <div className="button-chevron">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          </Link>
        </div>

        {/* Footer */}
        <div className="app-footer" ref={el => cardsRef.current[5] = el}>
          <p>By continuing, you agree to our <a href="#">Terms</a> & <a href="#">Privacy Policy</a></p>
        </div>
      </div>
    </div>
  );
};

export default AuthChoice;