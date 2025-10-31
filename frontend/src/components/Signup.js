import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const DEMO_OTP = "1234";

const SignupPage = () => {
  const [phone, setPhone] = useState("");
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [timer, setTimer] = useState(30);
  const isValidPhone = /^\d{10}$/.test(phone);
  const [popup, setPopup] = useState(null);
  const [showHelpCard, setShowHelpCard] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900); // 👈 Tracks screen size

  const navigate = useNavigate();

  // 👇 Detect screen resize for responsive image swap
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Timer logic for OTP countdown
  useEffect(() => {
    if (showOtpForm && timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [showOtpForm, timer]);

  const handlePhoneChange = (e) =>
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (!isValidPhone) {
      setPopup({ type: "error", message: "Please enter a valid number" });
      setTimeout(() => setPopup(null), 2000);
      return;
    }
    setShowOtpForm(true);
    setTimer(30);
    setOtp(["", "", "", ""]);
    setTimeout(() => {
      if (inputRefs[0].current) inputRefs[0].current.focus();
    }, 100);
  };

  const handleOtpChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const updated = [...otp];
    updated[idx] = val;
    setOtp(updated);
    if (val && idx < inputRefs.length - 1) {
      inputRefs[idx + 1].current.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === "Backspace" && otp[idx] === "" && idx > 0) {
      inputRefs[idx - 1].current.focus();
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.some((val) => val === "")) {
      setPopup({ type: "error", message: "Please enter a valid OTP" });
      setTimeout(() => setPopup(null), 2000);
      return;
    }
    if (otp.join("") !== DEMO_OTP) {
      setPopup({ type: "error", message: "Invalid OTP" });
      setTimeout(() => setPopup(null), 2000);
      return;
    }
    setPopup({ type: "success", message: "Number verification successful" });
    setTimeout(() => {
      setPopup(null);
      navigate("/email-verification");
    }, 1600);
  };

  const handleBack = () => {
    setShowOtpForm(false);
    setTimer(30);
    setOtp(["", "", "", ""]);
  };

  const timerLabel = `00:${String(timer).padStart(2, "0")}`;

  return (
    <div className="signup-page-container">
      {/* Popup Message */}
      {popup && (
        <div
          className={`signup-input-popup ${
            popup.type === "error" ? "error" : "success"
          }`}
          style={{
            position: "fixed",
            top: "44px",
            left: 0,
            right: 0,
            margin: "0 auto",
            maxWidth: 400,
            minWidth: 280,
            zIndex: 4000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            padding: "14px 0",
            fontWeight: 500,
            fontSize: "16px",
          }}
        >
          {popup.message}
        </div>
      )}

      {/* Top Brand Row */}
      <div className="hero-brand-row">
        <img src="/blackfetscr.svg" className="hero-fetscr-logo" alt="Logo" />
        <span className="hero-fetscr-text">FETSCR</span>
        <span className="hero-by-circle-container">
          <img
            src="/circlelogo.svg"
            className="hero-by-circle-img"
            alt="By Circle"
          />
          <span className="hero-by-circle-text">By</span>
        </span>
        <img src="/saiyanlogo.png" className="hero-saiyan-logo" alt="Partner" />
      </div>

      {/* Help Button + Card */}
      <button
        className="signup-help-btn"
        onClick={() => setShowHelpCard((prev) => !prev)}
      >
        Need any help?
      </button>
      {showHelpCard && (
        <div className="signup-help-card">
          <div className="help-card-row">
            <span className="help-card-label">📞</span>
            <span>+91-9876543210</span>
          </div>
          <div className="help-card-row">
            <span className="help-card-label">✉️</span>
            <span>Support@enabler.com</span>
          </div>
        </div>
      )}

      {/* Main Signup Card */}
      <div className="signup-card">
        <div className="signup-card-graphic">
          <div className="graphic-composite">
            {/* 👇 Dynamically swap images based on screen size */}
            <img
              src={isMobile ? "/signup/RSsignup.png" : "/signup/mobilecover.png"}
              alt="cover"
              className="graphic-person cover"
            />
          </div>
          <div className="signup-step-caption">Step 1: Mobile Verification</div>
        </div>

        {/* Right Form Section */}
        {!showOtpForm ? (
          <div className="signup-card-form">
            <h2 className="signup-title">
              Signup now by Enter Your Contact Details
            </h2>
            <div className="signup-subtitle">
              Join enabler and get services in simplest way
            </div>
            <form className="signup-form" onSubmit={handlePhoneSubmit}>
              <div className="signup-input-row">
                <span className="signup-input-prefix">+91</span>
                <span className="signup-divider"></span>
                <input
                  className="signup-input"
                  type="tel"
                  placeholder="Enter your number"
                  value={phone}
                  onChange={handlePhoneChange}
                  maxLength={10}
                />
              </div>
              <div className="signup-input-hint">
                You will receive an OTP on the given number
              </div>
              <button
                className={`signup-submit-btn${
                  isValidPhone ? " signup-submit-enabled" : ""
                }`}
                disabled={!isValidPhone}
                type="submit"
              >
                SUBMIT
              </button>
            </form>
            <div className="signup-login-link">
              Already have an account?{" "}
              <a href="#" className="signup-login-anchor">
                Login
              </a>
            </div>
          </div>
        ) : (
          <div className="signup-card-form" style={{ position: "relative" }}>
            <img
              src="/back-button.svg"
              alt="Back"
              className="signup-back-btn"
              onClick={handleBack}
              style={{
                position: "absolute",
                top: "18px",
                left: "36px",
                width: "32px",
                height: "32px",
                cursor: "pointer",
                zIndex: 10,
              }}
            />
            <h2 className="signup-title" style={{ marginTop: 24 }}>
              Verify Your OTP
            </h2>
            <div className="signup-input-hint">
              Enter the OTP sent to +91 {phone} to verify your number
            </div>
            <form className="signup-form" autoComplete="off" onSubmit={handleOtpSubmit}>
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  justifyContent: "center",
                  marginBottom: 8,
                }}
              >
                {otp.map((val, idx) => (
                  <input
                    key={idx}
                    ref={inputRefs[idx]}
                    className="otp-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={val}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    style={{
                      fontSize: "32px",
                      width: "48px",
                      height: "56px",
                      textAlign: "center",
                      border: "1px solid #C3C4D5",
                      borderRadius: "8px",
                      outline: "none",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  color: "#C60029",
                  textAlign: "center",
                  margin: "18px 0",
                }}
              >
                {timerLabel}
              </div>
              <button
                className={`signup-submit-btn${
                  otp.every((val) => val !== "")
                    ? " signup-submit-enabled"
                    : ""
                }`}
                style={{ marginTop: "8px" }}
                type="submit"
                disabled={otp.some((val) => val === "")}
              >
                SUBMIT
              </button>
              <div
                style={{
                  textAlign: "center",
                  fontSize: 12,
                  marginTop: "12px",
                  color: "#666",
                }}
              >
                Didn't receive OTP? Resend in {timerLabel} sec
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignupPage;
