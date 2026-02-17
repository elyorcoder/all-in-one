import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import GitUser from "./components/GitUser";
import Cinema from "./components/Cinema";
import University from "./components/University";
import Weather from "./components/Weather";
import Navbar from "./components/Navbar"
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<GitUser />} />
        <Route path="/Cinema" element={<Cinema />} />
        <Route path="/University" element={<University />} />
        <Route path="/Weather" element={<Weather />} />
      </Routes>
    </div>
  );
};
export default App;
