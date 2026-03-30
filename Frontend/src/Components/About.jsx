import React, { useState, useEffect } from "react";
import img1 from "../Images/img2.jfif";
import img2 from "../Images/img7.jfif";
import img3 from "../Images/image1.jfif";
import usePageTitle from "../hooks/UsePageTitle";
import LoadingSpinner from "./LoadingSpinner";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowPointer } from "@fortawesome/free-solid-svg-icons";

function About() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  usePageTitle("About");

  if (loading) {
    return <LoadingSpinner />;
  }
  return (
    <>
      <section
        className="section1 d-flex align-items-center"
        style={{ height: "80vh", backgroundColor: "#2b3e34" }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12 d-flex flex-column text-white me-lg-5">
              <h1 className=" fw-bold mt-3 mb-4">About us</h1>

              <p className="mb-3">
                At WoodWhisper, we create high-quality furniture that blends
                timeless craftsmanship with modern design. We focus on
                durability, detail, and style to bring comfort and elegance to
                your home. Our goal is to deliver pieces that not only look
                beautiful but also last for years.
              </p>
            </div>

            <div className="col-lg-7 col-md-12">
                <div className="image-section d-flex gap-2 align-items-end">

                    <img src={img1} alt="Front 1" className="rounded-4" style={{ height: "400px", width: "auto", objectFit: "cover" }} />

                    <img src={img3} alt="Main" className="rounded-4" style={{ height: "450px", width: "auto", objectFit: "cover" }} />

                    <img src={img2} alt="Main" className="rounded-4" style={{ height: "550px", width: "auto", objectFit: "cover" }} />

                </div>
            </div>
          </div>
        </div>
      </section>


      <section className="d-flex align-items-center justify-content-center text-center py-5">
  <div className="container" style={{ color: "#2b3e34" }}>

    <h5 className="fw-bolder my-4">
      About Us <FontAwesomeIcon icon={faArrowPointer} />
    </h5>

    <h3 className="fw-bold mx-auto col-lg-8 col-12">
      Crafting High-Quality Furniture That Combines Elegance, Comfort,
      and Durability to Transform Every Home into a Warm and Stylish Space
    </h3>

  </div>
</section>


{/* Section 3 */}
<section style={{ backgroundColor: "#b0a08d",marginBottom:'100px' }} className="py-5">
  <div className="container text-center">

    <h2 className="fw-bolder pb-3" style={{ color: "#2b3e34" }}>
      Our Story
    </h2>

    <div className="row pt-3 g-4">

      <div className="col-lg-4 col-md-6 col-12 border-end">
        <h3 className="fw-bold mb-4" style={{ color: "#2b3e34" }}>
          Our Craft Journey
        </h3>
        <p className="text-white">
          We started with a passion for designing elegant furniture that
          combines comfort and durability.
        </p>
      </div>

      <div className="col-lg-4 col-md-6 col-12 border-end">
        <h3 className="fw-bold mb-4" style={{ color: "#2b3e34" }}>
          Our Mission
        </h3>
        <p className="text-white">
          Our mission is to deliver high-quality furniture that enhances
          living spaces while focusing on sustainability and modern design.
        </p>
      </div>

      <div className="col-lg-4 col-12">
        <h3 className="fw-bold mb-4" style={{ color: "#2b3e34" }}>
          Our Values
        </h3>
        <p className="text-white">
          We believe in quality, innovation, and customer satisfaction as
          the foundation of everything we do.
        </p>
      </div>

    </div>
  </div>
</section>
    </>
  );
}

export default About;
