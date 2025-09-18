import React from "react";
import { Link } from "react-router-dom";
import "../styles/auth-shared.css";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function FoodPartnerRegister() {

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    axios.post("http://localhost:3000/api/auth/foodpartner/register",{
      name: businessName,
      phone,
      email,
      password,
      address
    },{ withCredentials: true})
      .then(response => {
        console.log(response.data);
        navigate("/create-food");
      })
      .catch(err => {
  // Show backend message if available
  if (err.response && err.response.data && err.response.data.message) {
    alert(err.response.data.message);  // or display in a div
  } else {
    console.error("Error during registration:", err);
  }
});

  };
  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center" }}>Partner sign up</h2>
        <p style={{ textAlign: "center", color: "var(--label)", marginBottom: "1.2rem", fontSize: "0.98rem" }}>
          Grow your business with our platform.<br />
          <span style={{ fontSize: "0.95rem" }}>
            Switch: <Link to="/user/register" style={{ color: "var(--primary)", textDecoration: "none" }}>User</Link> · <Link to="/food-partner/register" style={{ color: "var(--primary)", textDecoration: "none" }}>Food partner</Link>
          </span>
        </p>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="businessName">Business Name</label>
            <input id="businessName" name="businessName" type="text" placeholder="Tasty Bites" required />
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="text" placeholder="+91 01234 56789" required />
          </div>
        </div>
        {/* <div>
          <label htmlFor="contactName">Contact Name</label>
          <input id="contactName" type="text" placeholder="Jane Doe" required />
        </div> */}
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="business@example.com" required />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Password" required />
        </div>
        <div>
          <label htmlFor="address">Address</label>
          <input id="address" type="text" placeholder="123 Market Street" required />
          <span style={{ color: "var(--label)", fontSize: "0.92rem" }}>
            Full address helps customers find you faster.
          </span>
        </div>
        <button type="submit" style={{ marginTop: "1rem" }}>Create Partner Account</button>
        <p className="auth-link" style={{ marginTop: "1.2rem" }}>
          Already a partner? <Link to="/food-partner/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

export default FoodPartnerRegister;
