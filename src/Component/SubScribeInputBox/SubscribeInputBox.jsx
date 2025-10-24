import React from "react";
import "./SubscribeInput.css";
export const SubscribeInputBox = () => {
  return (
    <div className="subscribe-wrapper text-white py-5 text-center bg-red">
      <h2 className="mb-4">
        Subscribe to get updates on exciting offers <br /> & deals
      </h2>
      <div className="d-flex justify-content-center">
        <div className="input-group w-50">
          <input
            type="email"
            className="form-control subscribe-input"
            placeholder="Enter your email"
          />
          <button className="btn subscribe-btn">Subscribe</button>
        </div>
      </div>
    </div>
  );
};
