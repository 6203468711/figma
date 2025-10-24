import React from "react";

export const Collection = () => {
  return (
    <>
      <div className="container py-5">
        <div className="row g-3">
          <div className="col-md-4">
            <div className="position-relative">
              <img
                src="Group 50.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
              {/* This image is Blour it means background img ke uper dusra image laga hai */}
              <img
                src="Group 56.png"
                alt="Overlay"
                className="position-absolute start-0 bottom-0"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="position-relative">
              <img
                src="Group 51.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
              {/* This image is Blour it means background img ke uper dusra image laga hai */}
              <img
                src="Group 57.png"
                alt="Overlay"
                className="position-absolute start-0 bottom-0"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </div>
          </div>
          <div className="col-md-4">
            <div className="position-relative">
              <img
                src="Group 52.png"
                alt="Best Deal"
                className="img-fluid w-100"
                style={{ borderRadius: "4px" }}
              />
              {/* This image is Blour it means background img ke uper dusra image laga hai */}
              <img
                src="Group 58.png"
                alt="Overlay"
                className="position-absolute start-0 bottom-0"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
