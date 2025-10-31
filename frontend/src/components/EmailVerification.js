import React, { useState, useRef, useEffect } from "react";
import "./Signup.css";

const CORRECT_OTP = ["1", "2", "3", "4"];

const EmailVerification = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(27);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // ALERT STATE
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState(""); // "error" or "success"

  const otpRefs = [useRef(), useRef(), useRef(), useRef()];
  const isGmail = /^\S+@gmail\.com$/.test(email);
  const isValidEmail = fullName.trim() && isGmail;
  const isOtpFilled = otp.every((d) => d);

  // ✅ Detect screen resize for mobile/desktop image switch
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let timer;
    if (step === 2 && resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, resendTimer]);

  useEffect(() => {
    if (alertMsg) {
      const timer = setTimeout(() => setAlertMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [alertMsg]);

  const handleOtpChange = (index, value) => {
    if (value.length > 1 || !/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (alertMsg) setAlertMsg("");

    if (value && index < otpRefs.length - 1) {
      otpRefs[index + 1].current.focus();
    }
    if (!value && index > 0) {
      otpRefs[index - 1].current.focus();
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!isGmail) {
      setAlertMsg("Please enter valid email id");
      setAlertType("error");
      return;
    }
    if (isValidEmail) {
      setStep(2);
      setResendTimer(27);
      setOtp(["", "", "", ""]);
      setAlertMsg("");
    }
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.join("") === CORRECT_OTP.join("")) {
      setAlertMsg("Email verified successfully");
      setAlertType("success");
    } else {
      setAlertMsg("Please Enter a Valid OTP");
      setAlertType("error");
    }
  };

  return (
    <div className="signup-page-container">
      {/* TOP FIXED ALERT */}
      {alertMsg && (
        <div
          className={`signup-input-popup ${alertType}`}
          style={{
            position: "fixed",
            top: "36px",
            left: "0",
            right: "0",
            margin: "0 auto",
            width: "320px",
            zIndex: 99,
            textAlign: "center",
            fontSize: "17px",
            fontWeight: 500,
            borderRadius: "6px",
            padding: "12px 0",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          {alertMsg}
        </div>
      )}

      <div className="hero-brand-row">
        <img src="/signup/blackfetscr.svg" className="hero-fetscr-logo" alt="Logo" />
        <span className="hero-fetscr-text">FETSCR</span>
        <span className="hero-by-circle-container">
          <img src="/signup/circlelogo.svg" className="hero-by-circle-img" alt="By Circle" />
          <span className="hero-by-circle-text">By</span>
        </span>
        <img src="/signup/saiyanlogo.png" className="hero-saiyan-logo" alt="Partner" />
      </div>

      <button className="signup-help-btn">Need any help?</button>

      <div className="signup-card">
        {/* Left graphic */}
        <div
          className="signup-card-graphic"
          style={{
            background: "#2e2763",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 210,
              height: 300,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
            }}
          >
            {/* ✅ Auto-switch image for mobile/desktop */}
            <img
              src={isMobile ? "/signup/RSsignup.png" : "/signup/mobilecover.png"}
              alt="cover"
              style={{ width: 400, marginBottom: 18 }}
            />
            <div className="email-name"style={{ color: "#fff", marginTop: 16, fontSize: "17px", fontWeight: 600 }}>
              Step 2 : Email Verification
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="signup-card-form" style={{ position: "relative" }}>
          {step === 1 ? (
            <>
              <img
                src="/signup/back-button.svg"
                alt="Back"
                className="signup-back-btn"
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
              <h2 className="signup-title" style={{ marginTop: 28 }}>
                Enter Your Email Address
              </h2>
              <div
                className="signup-input-hint"
                style={{ color: "#2C2653", marginBottom: 18, marginTop: 0 }}
              >
                All account related information will be sent to this address.
              </div>

              <form className="signup-form" autoComplete="off" onSubmit={handleEmailSubmit}>
                <input
                  className="signup-input"
                  type="text"
                  placeholder="Enter your Full Name"
                  style={{
                    marginBottom: 14,
                    width: 440,
                    background: "#fff",
                    border: "1px solid #C3C4D5",
                    borderRadius: 8,
                  }}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <input
                  className="signup-input"
                  type="email"
                  placeholder="Enter your Email Id"
                  style={{
                    marginBottom: 18,
                    width: 440,
                    background: "#fff",
                    border: "1px solid #C3C4D5",
                    borderRadius: 8,
                  }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button
                  type="button"
                  className="signup-submit-btn signup-submit-enabled"
                  style={{
                    background: "#23273A",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 500,
                    margin: "0 0 14px 0",
                    height: 42,
                    borderRadius: 8,
                    border: "none",
                    width: "60%",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    /* Google sign-in logic */
                  }}
                >
                  <img
                    src="/signup/google-icon.svg"
                    alt=""
                    style={{ width: 20, marginRight: 12 }}
                  />
                  Sign-in with google
                </button>

                <div
                  style={{
                    textAlign: "center",
                    color: "#23273A",
                    fontWeight: 500,
                    margin: "10px 0",
                  }}
                >
                  Or
                </div>

                <button
                  className={`signup-submit-btn${isValidEmail ? " signup-submit-enabled" : ""}`}
                  type="submit"
                  disabled={!isValidEmail}
                  style={{ marginBottom: 0 }}
                >
                  SUBMIT
                </button>
              </form>
            </>
          ) : (
            <>
              <img
                src="/signup/back-button.svg"
                alt="Back"
                className="signup-back-btn"
                style={{
                  position: "absolute",
                  top: "18px",
                  left: "36px",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  zIndex: 10,
                }}
                onClick={() => setStep(1)}
              />

              <h2 className="signup-title" style={{ marginTop: 28, marginBottom: 14 }}>
                Verify Your OTP
              </h2>

              <div style={{ textAlign: "center", color: "#222", fontSize: 15, marginBottom: 20 }}>
                Enter the OTP sent to <span style={{ color: "#666" }}>{email}</span> to verify your
                email
              </div>

              <form className="signup-form" autoComplete="off" onSubmit={handleOtpSubmit}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 14,
                    margin: "16px 0",
                  }}
                >
                  {otp.map((digit, idx) => (
                    <input
                      key={idx}
                      type="text"
                      className={`otp-input${
                        alertType === "error" && alertMsg ? " otp-input-error" : ""
                      }`}
                      maxLength="1"
                      value={digit}
                      ref={otpRefs[idx]}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      style={{
                        width: 58,
                        height: 58,
                        fontSize: 22,
                        textAlign: "center",
                        border: "1.5px solid #C3C4D5",
                        borderRadius: 9,
                        background: "#fff",
                      }}
                    />
                  ))}
                </div>

                <div
                  style={{
                    textAlign: "center",
                    color: "#cd723f",
                    fontWeight: 500,
                    fontSize: 15,
                    marginBottom: 12,
                  }}
                >
                  00.{resendTimer < 10 ? `0${resendTimer}` : resendTimer}
                </div>

                <button
                  type="submit"
                  className={`signup-submit-btn${isOtpFilled ? " signup-submit-enabled" : ""}`}
                  style={{
                    margin: "0 auto",
                    background: "#232040",
                    width: "80%",
                    height: 46,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 17,
                    borderRadius: 7,
                    border: "none",
                    cursor: isOtpFilled ? "pointer" : "not-allowed",
                  }}
                  disabled={!isOtpFilled}
                >
                  SUBMIT
                </button>

                <div
                  style={{
                    textAlign: "center",
                    color: "#444",
                    marginTop: 12,
                    fontSize: 15,
                  }}
                >
                  Didn't receive OTP? Resend in 00:
                  {resendTimer < 10 ? `0${resendTimer}` : resendTimer} sec
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
