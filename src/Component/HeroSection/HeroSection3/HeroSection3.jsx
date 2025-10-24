import React from "react";

export const HeroSection3 = () => {
  return (
    <section className="container-fluid p-0">
      <div className="hero-section w-100">
        <img
          src="banner1 3.png"
          alt="hero"
          className="img-fluid w-100"
          style={{
            height: "auto",
            objectFit: "contain", // keep original size without cropping
            display: "block",
          }}
        />
      </div>
    </section>
  );
};
