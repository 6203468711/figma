import React from "react";
import "./Marque.css"; // Assuming you have a CSS file for styling
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS if needed

export const Marque = () => {
  return (
    <>
      <div class="marquee-container">
        <div class="marquee">
          <marquee>
            ✺ Free Shipping on over $200 ✺ Free Shipping on over $200 ✺ Free
            Shipping on over $200 ✺ Free Shipping on over $200 ✺ Free Shipping
            on over $200 ✺ Free Shipping on over $200 ✺
          </marquee>
        </div>
      </div>
    </>
  );
};
