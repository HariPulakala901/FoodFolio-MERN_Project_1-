import React from "react";
import "../styles/auth-shared.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function UserRegister() {

  const navigate = useNavigate();

  const handleSubmit = async (e) => { 
    e.preventDefault();
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const response = await axios.post("http://localhost:3000/api/auth/user/register",{
      Fullname: firstName + " " + lastName,
      email,
      password
    },{
      withCredentials: true
    })

    console.log(response.data);
    navigate("/")

  };
  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        {/* <h1 style={{ textAlign: "center" }}>Welcome to FOODFOLIO</h1> */}
        <h1
          style={{
            textAlign: "center",
            color: "#7924baff", // white for "Welcome to"
            fontSize: "2.4rem",
            marginBottom: "0.5rem",
            letterSpacing: "1px",
          }}
        >
          Welcome to{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #60a5fa, #9333ea)", // blue → purple gradient
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "bold",
            }}
          >
            FOODFOLIO
          </span>
        </h1>
        <h2 style={{ textAlign: "center" }}>Create your account</h2>
        <p
          style={{
            textAlign: "center",
            color: "var(--label)",
            marginBottom: "1.5rem",
            fontSize: "0.98rem",
          }}
        >
          Join to explore and enjoy delicious meals! <br />
          <span style={{ fontSize: "0.95rem" }}>
            Switch: <a href="/user/register" style={{ color: "var(--primary)", textDecoration: "none" }}>User</a> · <a href="/food-partner/register" style={{ color: "var(--primary)", textDecoration: "none" }}>Food partner</a>
          </span>
        </p>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="firstName">First Name</label>
            <input id="firstName" type="text" placeholder="Jane" required />
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="lastName">Last Name</label>
            <input id="lastName" type="text" placeholder="Doe" required />
          </div>
        </div>
        <div>
            <div style={{ flex: 1 }}>
            <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="you@example.com" required />
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              required
            />
          </div>
          {/* <div style={{ flex: 1 }}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm password"
              required
            />
          </div> */}
        </div>

        <button type="submit" style={{ marginTop: "1rem" }}>
          Sign Up
        </button>
        <p
          className="auth-link"
          style={{ marginTop: "1.2rem" }}
        >
          Already have an account? <a href="/user/login">Sign in</a>
        </p>

        {/* Social login icons at the bottom */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "1.2rem",
          marginTop: "2rem"
        }}>
          {/* Google */}
          {/* <a href="#" title="Sign in with Google" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #ea4335",
            borderRadius: "50%",
            width: 40,
            height: 40,
            background: "#fff"
          }}>
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" style={{ width: 22, height: 22 }} />
          </a> */}
          {/* Facebook */}
          {/* <a href="#" title="Sign in with Facebook" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #1877f3",
            borderRadius: "50%",
            width: 40,
            height: 40,
            background: "#fff"
          }}>
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="Facebook" style={{ width: 22, height: 22 }} />
          </a> */}
          {/* Apple */}
          {/* <a href="#" title="Sign in with Apple" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #000",
            borderRadius: "50%",
            width: 40,
            height: 40,
            background: "#fff"
          }}>
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" alt="Apple" style={{ width: 22, height: 22 }} />
          </a> */}
          {/* Email */}
          {/* <a href="#" title="Sign in with Email" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #6b7280",
            borderRadius: "50%",
            width: 40,
            height: 40,
            background: "#fff"
          }}>
            <img src="https://cdn.jsdelivr.net/gh/feathericons/feather/icons/mail.svg" alt="Email" style={{ width: 22, height: 22, filter: "invert(40%)" }} />
          </a> */}
        </div>
      </form>
    </div>
  );
}

export default UserRegister;