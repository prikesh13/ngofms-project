import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpStep, setIsOtpStep] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsOtpStep(true); // Simulate OTP step
    } else {
      alert("Please enter email and password.");
    }
  };

  const handleOtpVerify = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      alert("Login Successful ✅");
      navigate("/dashboard");
    } else {
      alert("Invalid OTP. Try 123456 for demo.");
    }
  };

  return (
    <div className="login-container">
      {!isOtpStep ? (
        <>
          <h2>Login to NGOFMS</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Login</button>
          </form>
        </>
      ) : (
        <>
          <h2>Enter OTP (2FA Demo)</h2>
          <form onSubmit={handleOtpVerify}>
            <input type="text" placeholder="Enter 6-digit OTP" onChange={(e) => setOtp(e.target.value)} />
            <button type="submit">Verify</button>
          </form>
        </>
      )}
    </div>
  );
};

export default Login;
