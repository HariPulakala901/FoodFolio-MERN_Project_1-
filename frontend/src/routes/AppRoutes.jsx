// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
// import UserRegister from "../pages/UserRegister";
// import WhooseRegister from "../pages/WhooseRegister";
// import UserLogin from "../pages/UserLogin";
// import FoodPartnerRegister from "../pages/FoodPartnerRegister";
// import FoodPartnerLogin from "../pages/FoodPartnerLogin";
// import Home from "../pages/general/Home";
// import CreateFood from "../pages/food-partner/CreateFood";
// import Profile from "../pages/food-partner/profile";

// const AppRoutes = () => (
//   <Router>
//     <Routes>
//       {/* <Route path="/" element={<Navigate to="/user/login" />} /> */}
//       <Route path="/register" element={<WhooseRegister />} />
//       <Route path="/user/register" element={<UserRegister />} />
//       <Route path="/user/login" element={<UserLogin />} />
//       <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
//       <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
//       <Route path="/food-partner/profile" element={<Profile />} />
//       <Route path="/" element={<Home />} />
//       <Route path="/create-food" element={<CreateFood />} />
//       <Route path="*" element={<h2 style={{textAlign:'center'}}>404 Not Found</h2>} />
//     </Routes>
//   </Router>
// );

// export default AppRoutes;\




import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import UserRegister from "../pages/UserRegister";
import WhooseRegister from "../pages/WhooseRegister";
import UserLogin from "../pages/UserLogin";
import FoodPartnerRegister from "../pages/FoodPartnerRegister";
import FoodPartnerLogin from "../pages/FoodPartnerLogin";
import Home from "../pages/general/Home";
import CreateFood from "../pages/food-partner/CreateFood";
import Profile from "../pages/food-partner/profile";

const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/register" element={<WhooseRegister />} />
      <Route path="/user/register" element={<UserRegister />} />
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
      <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
      {/* FIX: Add :id to profile route! */}
      
      <Route path="/food-partner/profile/:id" element={<Profile />} />
      <Route path="/" element={<Home />} />
      <Route path="/create-food" element={<CreateFood />} />
      <Route path="*" element={<h2 style={{textAlign:'center'}}>404 Not Found</h2>} />
    </Routes>
  </Router>
);

export default AppRoutes;