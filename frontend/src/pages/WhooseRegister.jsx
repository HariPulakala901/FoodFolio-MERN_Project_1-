import React from "react";
import {Link} from "react-router-dom";
import "../styles/auth-shared.css";

const WhooseRegister = () => {
  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="choose-register-title">
        <header>
          <h1 id="choose-register-title" className="auth-title">Register</h1>
          <p className="auth.subtitle">Pick how you want to join the platform</p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link to="/user/register" className="auth-subtitle">
            Register as User
          </Link>

          <Link to="/food-partner/register" className="auth-subtitle">
            Register as Food Partner
          </Link>

          <Link to="/user/login" className="auth-subtitle">
            Login as User
          </Link>

          <Link to="/food-partner/login" className="auth-subtitle">
            Login as Food Partner
          </Link>
        </div>
      </div>
    </div>
  )
}
export default WhooseRegister;