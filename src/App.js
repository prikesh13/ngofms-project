import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import DonationForm from "./components/DonationForm";
import ImpactReport from "./components/ImpactReport";
import ExpenseTracker from "./components/ExpenseTracker";
import Contact from "./components/Contact";
import PaymentGateway from "./components/PaymentGateway";
import Footer from "./components/Footer";

import "./App.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Top Navbar */}
        <Navbar />

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/donate" element={<DonationForm />} />
          <Route path="/payment" element={<PaymentGateway />} />
          <Route path="/impact" element={<ImpactReport />} />
          <Route path="/expenses" element={<ExpenseTracker />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer (Displayed on every page) */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
