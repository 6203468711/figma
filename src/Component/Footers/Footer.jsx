import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

export const Footer = () => {
  return (
    <div className="container my-5">
      <hr className="mb-4" />
      <footer
        className="text-center text-lg-start text-black"
        style={{ backgroundColor: "white" }}
      >
        <div className="container p-4 pb-0">
          <section>
            <div className="row">
              <div className="col-lg-4 col-md-6 mb-4 mb-md-0">
                <h5 className="text-uppercase">FOOTER CONTENT</h5>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit...
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Quidem quo ratione, praesentium corporis aspernatur quas
                  tempora incidunt officiis excepturi. Repudiandae rerum ea
                  libero? Necessitatibus voluptatem earum accusantium labore!
                  Ea, nulla.
                </p>

                {/* Social Icons */}
                <div className="d-flex justify-content-center gap-3 mt-4">
                  <a href="#" className="btn btn-primary rounded-circle p-3">
                    <FaFacebookF />
                  </a>
                  <a href="#" className="btn btn-info rounded-circle p-3">
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="btn rounded-circle p-3"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, #feda75, #d62976, #962fbf)",
                      color: "white",
                    }}
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="#"
                    className="btn rounded-circle p-3"
                    style={{ backgroundColor: "#0077B5", color: "white" }}
                  >
                    <FaLinkedinIn />
                  </a>
                  <a href="#" className="btn btn-danger rounded-circle p-3">
                    <FaPinterestP />
                  </a>
                </div>
              </div>

              {[1, 2, 3, 4].map((item) => (
                <div className="col-lg-2 col-md-6 mb-4 mb-md-0" key={item}>
                  <h5 className="text-uppercase">Links</h5>
                  <ul className="list-unstyled mb-0">
                    <li>
                      <a href="#!" className="text-black">
                        Link 1
                      </a>
                    </li>
                    <li>
                      <a href="#!" className="text-black">
                        Link 2
                      </a>
                    </li>
                    <li>
                      <a href="#!" className="text-black">
                        Link 3
                      </a>
                    </li>
                    <li>
                      <a href="#!" className="text-black">
                        Link 4
                      </a>
                    </li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <hr className="mb-4" />
        </div>

        <div
          className="text-center p-3"
          style={{ backgroundColor: "dark-gray" }}
        >
          © 2025 Copyright:
          <a className="text-black ms-2" href="#">
            santosh kumar
          </a>
        </div>
      </footer>
    </div>
  );
};
