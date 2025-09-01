import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import WeatherBackground from "./Pages/Weather/WeatherBackground";
import Dashboard from "./Pages/Dashboard/Dashboard"; // Adjust path
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WeatherBackground />} />

        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
};

export default App;
