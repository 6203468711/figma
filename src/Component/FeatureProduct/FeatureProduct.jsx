import React from "react";

export const FeatureProduct = () => {
  return (
    <>
      <div className="container py-1">
        <div className="row g-2">
          <div className="col-md-3">
            <div className="position-relative">
              <img
                src="Rectangle 3.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
              <div className="position-absolute top-50 start-50 translate-middle text-center text-dark">
                <div className="d-flex gap-3">
                  <img src="Group 72.png" alt="star" />
                  <img src="Group 72.png" alt="star" />
                  <img src="Group 72.png" alt="star" />
                </div>
              </div>
              <div className="text-center">
                <p className="mb-2">This is the paragraph</p>

                <h5 className="mb-3">$299</h5>

                <div className="d-flex justify-content-center ">
                  <img src="Group 32.png" style={{ height: 40 }} />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="position-relative">
              <img
                src="Rectangle 4.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
            </div>
            <div className="text-center">
              <p className="mb-2">This is the paragraph</p>

              <h5 className="mb-3">$299</h5>

              <div className="d-flex justify-content-center ">
                <img src="Group 32.png" style={{ height: 40 }} />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="position-relative">
              <img
                src="Rectangle 5.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
            </div>
            <div className="text-center">
              <p className="mb-2">This is the paragraph</p>

              <h5 className="mb-3">$299</h5>

              <div className="d-flex justify-content-center ">
                <img src="Group 32.png" style={{ height: 40 }} />
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="position-relative">
              <img
                src="Rectangle 6.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
            </div>

            <div className="text-center">
              <p className="mb-2">This is the paragraph</p>

              <h5 className="mb-3">$299</h5>

              <div className="d-flex justify-content-center ">
                <img src="Group 32.png" style={{ height: 40 }} />
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex m-4 justify-content-center">
          <div className="text-center my-4">
            <button
              className="btn custom-viewall-btn text-white px-5 py-2  rounded-1"
              style={{ backgroundColor: "#770015", fontSize: "20px" }}
            >
              VIEW ALL
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
