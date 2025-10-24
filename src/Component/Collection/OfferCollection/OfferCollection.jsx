import React from "react";

// Reusable  card
const OfferCard = ({ image, icon, title, discount, saleText, buttonText }) => {
  return (
    <div className="col-md-6">
      <div className="position-relative">
        <img
          src={image}
          alt="Offer"
          className="img-fluid w-100"
          style={{ borderRadius: "10px" }}
        />
        <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
          <img
            src={icon}
            alt="Icon"
            style={{ width: "120px", marginBottom: "30px" }}
          />
          <h4 className="fw-bold mb-2" style={{ fontSize: "24px" }}>
            {title}
          </h4>
          <h1 className="fw-bold mb-2" style={{ fontSize: "60px" }}>
            {discount}
          </h1>
          <h5 className="mb-4" style={{ fontSize: "22px" }}>
            {saleText}
          </h5>
          <button
            className="btn"
            style={{
              backgroundColor: "transparent",
              border: "1px solid white",
              padding: "10px 30px",
              fontSize: "14px",
              fontWeight: "500",
              color: "white",
            }}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export const OfferCollection = () => {
  //  data list
  const offerCards = [
    {
      image: "Rectangle 12.png",
      icon: "diamond 1.png",
      title: "Hurry Up!",
      discount: "85% OFF",
      saleText: "Limited Time",
      buttonText: "SHOP NOW",
    },
    {
      image: "Rectangle 13.png",
      icon: "discount 1.png",
      title: "Mega Deal",
      discount: "70% OFF",
      saleText: "Today Only",
      buttonText: "GRAB DEAL",
    },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4">
        {offerCards.map((card, index) => (
          <OfferCard
            key={index}
            image={card.image}
            icon={card.icon}
            title={card.title}
            discount={card.discount}
            saleText={card.saleText}
            buttonText={card.buttonText}
          />
        ))}
      </div>
    </div>
  );
};
