import React from 'react'
import { Routes, Route } from 'react-router-dom';
import UserRegister from '../pages/user/UserRegister';
import UserLogin from '../pages/user/UserLogin';
import UserProfile from '../pages/user/UserProfile';
import FoodPartnerRegister from '../pages/food-partner/FoodPartnerRegister';
import FoodPartnerLogin from '../pages/food-partner/FoodPartnerLogin';
import FoodPartnerProfile from '../pages/food-partner/FoodPartnerProfile';
import Home from '../pages/general/home';
import CreateFood from '../pages/food-partner/CreateFood';
import Profile from '../pages/food-partner/profile';
import Saved from '../pages/general/Saved';
import FoodDetail from '../pages/general/FoodDetail';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Define your routes here */}
      <Route path="/" element={<Home />} />
      <Route path="/user/register" element={<UserRegister />} />
      <Route path="/user/login" element={<UserLogin />} />
      <Route path="/user/profile" element={<UserProfile />} />
      <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
      <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
      <Route path="/food-partner/profile-me" element={<FoodPartnerProfile />} />
      <Route path="/create-food" element={<CreateFood/>} />
      <Route path="/food-partner/profile/:id" element={<Profile/>} />
      <Route path="/saved" element={<Saved/>} />
      <Route path="/food/:foodId" element={<FoodDetail/>} />
    </Routes>
  )
}

export default AppRoutes