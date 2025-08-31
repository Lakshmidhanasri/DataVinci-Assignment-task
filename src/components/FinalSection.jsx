// FinalSection.jsx
import React from "react";
import "./FinalSection.css";

export default function FinalSection() {
  return (
    <div className="final-section">
      {/* Reward Points */}
      <div className="reward-points">
        <span className="club">Colourclub members earn up to</span>
        <span className="points">56</span>
        <span className="text">
          reward points when buy this item. <a href="#">Sign up or log in</a>
        </span>
      </div>

      {/* Delivery Info */}
      <div className="delivery">
        <div>
          <p className="label">DELIVERY</p>
          <p>FREE DELIVERY ON ORDERS OVER $30</p>
        </div>
        <div>
          <p className="label">ESTIMATED DELIVERY DATE:</p>
          <p>Jun 9 - Jun 13</p>
        </div>
      </div>

      {/* After Pay */}
      <div className="afterpay">
        <p>
          or 4 interest-free payments of <strong>$13.97</strong> with{" "}
          <span className="afterpay-badge">$</span>
          <strong>After Pay</strong>
        </p>
      </div>

      {/* UMF Scale */}
      <div className="umf-scale">
        <p className="label">UMF™ SCALE</p>
        <div className="scale">
          {["10+", "15+", "20+", "24+", "26+", "28+", "30+"].map((v) => (
            <div
              key={v}
              className={`scale-item ${v === "24+" ? "active" : ""}`}
            >
              UMF™ {v}
            </div>
          ))}
        </div>
      </div>

      {/* Taste Profile */}
      <div className="taste-profile">
        <p className="label">TASTE PROFILE</p>
        <div className="slider">
          <span>Clean & Intense</span>
          <input type="range" min="1" max="100" value="50" readOnly />
          <span>Bold & Intense</span>
        </div>
      </div>
    </div>
  );
}
