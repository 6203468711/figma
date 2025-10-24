import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const categories = [
  {
    img: "Group 244.png",
    label: "Men’s T-Shirts",
    bg: "#f9dce2",
  },
  {
    img: "Group 245.png",
    label: "Women’s Wear",
    bg: "#d9d1ec",
  },
  {
    img: "Group 246.png",
    label: "Winter Collections",
    bg: "#d3eef1",
  },
  {
    img: "Group 247.png",
    label: "Hooded T-Shirts",
    bg: "#f1f4d7",
  },
  {
    img: "Group 248.png",
    label: "Polo Neck T-Shirts",
    bg: "#f3d7d7",
  },
  {
    img: "Group 249.png",
    label: "Full Sleeves T-Shirts",
    bg: "#d7f3de",
  },
];

const CategorySection = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        {categories.map((vikash, index) => (
          <div
            key={index}
            className="col-6 col-sm-4 col-md-2 d-flex flex-column align-items-center mb-4"
          >
            <div
              className="rounded-circle d-flex align-items-center justify-content-center mb-2"
              style={{
                backgroundColor: vikash.bg,
                width: "150px",
                height: "150px",
                overflow: "hidden",
              }}
            >
              <img
                src={vikash.img}
                alt={vikash.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
            <p className="text-center fw-medium">{vikash.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
