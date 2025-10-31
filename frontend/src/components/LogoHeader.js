import React from 'react';
import './LogoHeader.css';

const LogoHeader = () => (
  <div className="logo-header">
    <img src={process.env.PUBLIC_URL + "/fetscrlogo.svg"} alt="main logo" className="logo-main" />
    <span className="logo-title">FETSCR</span>
    <span className="logo-circle">
      <img src={process.env.PUBLIC_URL + "/circlelogo.svg"} alt="circle" className="circle-img"/>
      <span className="by-text">By</span>
    </span>
    <img src={process.env.PUBLIC_URL + "/saiyanlogo.png"} alt="brand" className="logo-right" />
  </div>
);

export default LogoHeader;
