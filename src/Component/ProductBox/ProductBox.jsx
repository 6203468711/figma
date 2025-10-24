import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export const ProductBox = () => {
  return (
    <div className="container py-1">
      <div className="row g-3">
        {/* Row 1 - Two Big Banners */}
        <div className="col-md-6">
          <div className="position-relative">
            <img
              src="image 2.png"
              alt="Baggy"
              className="img-fluid w-100"
              style={{ borderRadius: "4px" }}
            />
            {/* <div className="position-absolute top-50 start-50 translate-middle text-center text-dark">
              <h4 className="fw-bold">BAGGY</h4>
              <p className="bg-dark text-white px-2 py-1 d-inline rounded">
                UPTO 60% OFF
              </p>
            </div> */}
          </div>
        </div>

        <div className="col-md-6">
          <div className="position-relative">
            <img
              src="image 3.png"
              alt="Winter"
              className="img-fluid w-100"
              style={{ borderRadius: "4px" }}
            />
          </div>
        </div>

        {/* Row 2 - Three Small Banners */}
        <div className="col-md-4">
          <div className="position-relative">
            <img
              src="image 4.png"
              alt="Women's Wear"
              className="img-fluid w-100"
              style={{ borderRadius: "4px" }}
            />
          </div>
        </div>

        <div className="col-md-4">
          <div className="position-relative">
            <img
              src="image 6.png"
              alt="Best Deal"
              className="img-fluid w-100"
              style={{ borderRadius: "4px" }}
            />
          </div>
        </div>

        <div className="col-md-4">
          <div className="position-relative">
            <img
              src="image 5.png"
              alt="Trendy"
              className="img-fluid w-100"
              style={{ borderRadius: "4px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
