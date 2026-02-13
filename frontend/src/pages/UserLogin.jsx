import React from "react";
import "../styles/auth-shared.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function UserLogin() {
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try{
    const response = await axios.post("http://localhost:3000/api/auth/user/login",{
      email,
      password
    },{
      withCredentials: true
    })
    console.log(response.data);
    navigate("/home")
  }catch (error) {
    if (error.response && error.response.data) {
      alert(error.response.data.message); // shows "Invalid email or Password"
    } else {
      alert("Something went wrong. Please try again.");
    }
    console.error("Login error:", error);
  }
  };



  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center" }}>User Login</h2>
        
        

        {/* ...rest of your login form fields... */}
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Enter your email" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Enter your password" required />

        <div style={{ textAlign: "right", marginBottom: "0.5rem" }}>
          <a href="/forgot-password" style={{ color: "var(--primary)", fontSize: "0.95rem", textDecoration: "none" }}>
            Forgot password?
          </a>
        </div>

        <button type="submit">Login</button>
        <p className="auth-link">
          Don't have an account? <a href="/user/register">Register</a>
        </p>
      </form>
    </div>
  );
}

export default UserLogin;
