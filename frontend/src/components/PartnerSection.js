import React from 'react';
import './PartnerSection.css';

const logos = [
  "Frame (1).svg",
  "Frame.svg",
  "Frame (6).svg",
  "Frame (3).svg",
  "Frame (5).svg",
  "Frame (2).svg",
  "Frame (4).svg"
];

const features = [
  {
    icon: "featureIcons[0].svg",
    title: "Sales & SDR",
    desc: "Generate qualified leads and prospect lists from any website or directory."
  },
  {
    icon: "featureIcons[1].svg",
    title: "Marketing Ops",
    desc: "Track competitors, monitor mentions, and gather market intelligence."
  },
  {
    icon: "featureIcons[2].svg",
    title: "Research",
    desc: "Collect data for academic research, market analysis, and business intelligence."
  },
  {
    icon: "featureIcons[3].svg",
    title: "Real Estate",
    desc: "Monitor property listings, track market trends, and identify opportunities."
  },
];

const PartnerSection = () => (
  <section className="partnersection" style={{ position: 'relative', overflow: 'hidden' }}>
    {/* SVG Background */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1280"
      height="900"
      viewBox="0 0 1280 704"
      fill="none"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "1310",
        zIndex: 0,
        pointerEvents: "none",
        userSelect: "none"
      }}
    >
      <path
        d="M0 0H1280V587.284L636.5 649.321L316 674L0 703.5V0Z"
        fill="url(#paint0_linear_1_255)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1_255"
          x1="649"
          y1="0"
          x2="641.418"
          y2="670.016"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop offset="0.495192" stopColor="#AC9EFF" />
          <stop offset="1" stopColor="#836FFF" />
        </linearGradient>
      </defs>
    </svg>

    <div style={{ position: 'relative', zIndex: 1 }}>
      {/* Partner Logo Marquee (SVG Images Only) */}
      <div className="trusted-partners">
        <div className="partners-label">Trusted Partners</div>
        <div className="partner-logos-marquee">
          <div className="logos-track">
            {[...logos, ...logos].map((logo, i) => (
              <div className="logo-label-wrap" key={i}>
                <img
                  src={process.env.PUBLIC_URL + "/" + logo}
                  alt=""
                  className="partner-logo"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <img
        src={process.env.PUBLIC_URL + "/cssbox.png"}
        alt="Logo"
        className="cssbox-img"
      />

      {/* Perfect for Every Team Section */}
      <div className="perfect-team-section">
        <h2 className="perfect-title">Perfect For Every Team</h2>
        <p className="perfect-desc">
          See how different teams use FETSCR to power their growth
        </p>
      </div>

      {/* Features Grid using Public Folder Icons */}
      <div className="features-section">
        <div className="features-grid">
          {features.map((ft) => (
            <div className="feature-card" key={ft.title}>
              <div className="feature-icon">
                <img
                  src={process.env.PUBLIC_URL + "/" + ft.icon}
                  alt={ft.title}
                  className="feature-icon-img"
                />
              </div>
              <div className="feature-content">
                <div className="feature-title">{ft.title}</div>
                <div className="feature-desc">{ft.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA / Lead Section */}
      <div className="lead-section">
        <h3 className="lead-title">
          From raw pages to ready-to-use leads—<br />
          <span>automatically.</span>
        </h3>
        <p className="lead-desc">
          Stop wasting time on manual data collection. Start building your lead pipeline today.
        </p>
        <button className="lead-btn">Get Fetscr</button>
      </div>
    </div>
  </section>
);

export default PartnerSection;
