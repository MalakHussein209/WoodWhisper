import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faAnglesUp } from "@fortawesome/free-solid-svg-icons";
import logo from "../Images/logoNavBar.png";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer
        className="pt-5 pb-3 text-white "
        style={{ backgroundColor: "#2b3e34" }}
      >
        <div className="container">
          <div className="row gy-5 justify-content-between mb-5">
            <div className="col-10 col-md-5 col-lg-4">
              <img
                src={logo}
                alt="logo"
                style={{ height: "130px", width: "320px" }}
              />

              <p className="mt-4" style={{ lineHeight: "1.8" }}>
                At WoodWhisper, we believe that furniture is more than just
                design — it's a reflection of your lifestyle. Our pieces are
                thoughtfully crafted to combine comfort, durability, and
                timeless elegance, bringing warmth and character into every
                corner of your home
              </p>

              <button className="btn btn-outline-light mt-4" onClick={scrollToTop}>
                <FontAwesomeIcon icon={faAnglesUp} className="arrow-icon" />
                <span>BACK TO TOP</span>
              </button>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <h3 className="mb-4 fw-bold mt-5">Contact Us</h3>

              <p className="mb-2">Email: WoodWhisper@gmail.com</p>
              <p className="mb-2">Phone: +20 123 456 7890</p>
              <p className="mb-0">Location: WoodWhisper Branches</p>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <h3 className="mb-4 fw-bold mt-5">Follow Us</h3>

              <div className="d-flex flex-column">
                <a href="#" className="text-white text-decoration-none mb-3">
                  <FontAwesomeIcon icon={faFacebookF} className="me-2" />
                  Facebook
                </a>

                <a href="#" className="text-white text-decoration-none mb-3">
                  <FontAwesomeIcon icon={faInstagram} className="me-2" />
                  Instagram
                </a>

                <a href="#" className="text-white text-decoration-none">
                  <FontAwesomeIcon icon={faTwitter} className="me-2" />
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="text-center pt-5 mt-3 border-top border-light">
            <p className="mb-0">
              WoodWhisper &copy; 2026. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
