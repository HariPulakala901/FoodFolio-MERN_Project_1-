// import React from "react";
// import "../styles/auth-shared.css";

// function FoodPartnerLogin() {
//   return (
//     <div className="auth-container">
//       <form className="auth-form">
//         <h2>Food Partner Login</h2>
//         <label htmlFor="email">Email</label>
//         <input id="email" type="email" placeholder="Enter your email" required />

//         <label htmlFor="password">Password</label>
//         <input id="password" type="password" placeholder="Enter your password" required />

//         <button type="submit">Login</button>
//         <p className="auth-link">
//           Don't have an account? <a href="/food-partner/register">Register</a>
//         </p>
//       </form>
//     </div>
//   );
// }

// export default FoodPartnerLogin;

import React from "react";
import "../styles/auth-shared.css";
import axios from "axios";
import {Link} from "react-router-dom";
import {useNavigate} from "react-router-dom";

function FoodPartnerLogin() {

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post("http://localhost:3000/api/auth/foodpartner/login",{
      email,
      password
    },{
      withCredentials: true
    })
    console.log(response.data);
    navigate("/create-food")
  };


  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center" }}>Food Partner Login</h2>
        <p style={{ textAlign: "center", color: "var(--label)", marginBottom: "1.2rem", fontSize: "0.98rem" }}>
          Welcome back to our platform.<br />
        </p>
        {/* <div style={{ display: "flex", gap: "0.75rem" }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="businessName">Business Name</label>
            <input id="businessName" type="text" placeholder="Tasty Bites" required />
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="text" placeholder="+91 01234 56789" required />
          </div>
        </div> */}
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
        {/* <div>
          <label htmlFor="address">Address</label>
          <input id="address" type="text" placeholder="123 Market Street" required />
          <span style={{ color: "var(--label)", fontSize: "0.92rem" }}>
            Full address helps customers find you faster.
          </span>
        </div> */}
        <button type="submit" style={{ marginTop: "1rem" }}>Login</button>
        <p className="auth-link" style={{ marginTop: "1.2rem" }}>
          Don't have a Account ? <Link to="/food-partner/register">Register</Link>
        </p>
      </form>
    </div>
  );
}
export default FoodPartnerLogin;