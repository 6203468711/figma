import React from "react";

const images = ["image 1.png"]; // Add as many image paths as needed

export const HeroSection = () => {
  return (
    <section className="container-fluid p-0">
      {images.map((img, index) => (
        <div key={index} className="w-100">
          <img
            src={img}
            alt={`hero-${index}`}
            className="w-100"
            style={{
              height: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      ))}
    </section>
  );
};
