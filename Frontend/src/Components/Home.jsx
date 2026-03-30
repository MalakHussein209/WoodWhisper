import React, { useState, useEffect } from "react";
import "../css/home.css";
import { Link, NavLink } from "react-router-dom";
import LoadingSpinner from "./LoadingSpinner";

import img1 from '../Images/image7.jfif'
import img2 from '../Images/front2.jfif'
import img3 from '../Images/image4.jfif'
import img4 from '../Images/image9.jfif'
import img5 from "../Images/image13.jfif"
import img6 from "../Images/image15.jfif"
import img7 from "../Images/image16.jfif"
import img8 from "../Images/image17.jfif"
import img9 from "../Images/image19.jfif"
import img10 from "../Images/image20.jfif"
import img11 from "../Images/image21.jfif"
import img12 from "../Images/image29.jfif"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward } from "@fortawesome/free-solid-svg-icons";
import usePageTitle from "../hooks/UsePageTitle";



const categories = [
  {
    title: "Kitchen Cabinets",
    image: img5,
    className: "item1",
  },
  {
    title: "Closet Wardrobes",
    image: img6,
    className: "item2",
  },
  {
    title: "Sanitary Ware",
    image: img7,
    className: "item3",
  },
  {
    title: "Wood Flooring",
    image: img8,
    className: "item4",
  },
  {
    title: "Doors and Windows",
    image: img9,
    className: "item5",
  },
  {
    title: "Lighting",
    image: img10,
    className: "item6",
  },
  {
    title: "Marble And Tile",
    image: img11,
    className: "item7",
  },
  {
    title: "Furniture",
    image: img12,
    className: "item8",
  },
];


const Product = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  usePageTitle("Home");

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>


     <section className="section1 d-flex align-items-center" style={{ height: "80vh", backgroundColor: "#2b3e34" }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-4 col-md-12 d-flex flex-column text-white me-lg-5">
                <h1 className=" fw-bold mt-3 mb-4">WoodWhisper</h1>

                <p className="mb-3">
                  At WoodWhisper, we believe that furniture is more than just
                  something you place in a room—it's the soul of your home.
                  Every piece we create is inspired by the quiet beauty of
                  natural wood, carefully crafted to bring warmth, comfort, and
                  timeless elegance into your everyday life. Our collections
                  blend modern design with authentic craftsmanship, offering
                  furniture that is not only visually stunning but also built to
                  last.
                </p>
              </div>

              <div className="col-lg-7 col-md-12">
                <div className="image-section d-flex gap-2">

                  <img src={img4} alt="Main" className=" rounded-4" style={{ height: '450px', width: 'auto', objectFit: 'cover',marginTop:'35px' }}/>

                 <div className=" d-flex flex-column gap-3 mt-lg-5 mt-0">
                   <img src={img2} alt="Front 2" className=" rounded-4" style={{ height: '200px', width: 'auto', objectFit: 'cover' }}/>
                    <img src={img1} alt="Front 1" className=" rounded-4" style={{ height: '200px', width: 'auto', objectFit: 'cover' }}/>

                 </div>


                  <img src={img3} alt="Main" className=" rounded-4" style={{ height: '550px', width: 'auto', objectFit: 'cover' }}/>

                </div>
              </div>
            </div>
          </div>
        </section>

      <section className="product-categories mt-5">
        <div className="container">
          <h1 className="mb-5 fw-bold text-center" style={{ color: "#2b3e34" }}>
            Product Category
          </h1>
          <div className="categories-grid">
            {categories.map((item, index) => (
              <Link
                key={index}
                to={`/Products?category=${item.title.toLowerCase().replace(/\s+/g, '_')}`}
                className={`grid-item ${item.className}`}
                style={{ backgroundImage: `url(${item.image})`,textDecoration:'none' }}
              >
                <div className="overlay"></div>
                <h3>{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="d-flex align-items-center py-5" style={{ minHeight: "50vh",backgroundColor: "#b0a08d" }}>
        <div className="container">
          <div className="row align-items-center gy-5">
            
            <div className="col-12 col-lg-5 text-white">
              <h3 className="mb-3 mb-3 fw-bold">We Create the Best Furniture for Your Home</h3>
              <p className="mb-4 fs-6">We design and craft high-quality furniture that combines comfort, style, and durability. Our pieces are made to transform your home into a warm and elegant space.</p>
              <NavLink className="btn rounded-5 py-2 px-4 px-md-5" to='/Contact' style={{backgroundColor: "#2b3e34", color: "white" }}>Contact Us</NavLink>
            </div>

            
            <div className="col-12 col-lg-7">
              
              <div className="row gy-4 mb-4">
                <div className="col-12 col-md-6">
                  <h5 style={{ color: "#2b3e34" }} className="fw-bold mb-2"><FontAwesomeIcon icon={faAward} className="me-2" /> Skilled Craftsmanship
                  </h5>
                  <p className="text-white mb-0">Our furniture is carefully handcrafted by experienced makers who focus on every detail.
                  </p>
                </div>

                <div className="col-12 col-md-6">
                  <h5 style={{ color: "#2b3e34" }} className="fw-bold mb-2">
                    <FontAwesomeIcon icon={faAward} className="me-2" />
                    Premium Materials
                  </h5>
                  <p className="text-white mb-0">We use strong wood and high-quality materials to ensure beauty, comfort, and long-lasting durability.
                  </p>
                </div>
              </div>

              
              <div className="row gy-4">
                <div className="col-12 col-md-6">
                  <h5 style={{ color: "#2b3e34" }} className="fw-bold mb-2">
                    <FontAwesomeIcon icon={faAward} className="me-2" />
                    Modern & Elegant Design
                  </h5>
                  <p className="text-white mb-0">Our collections are created to match modern interiors while adding warmth and personality to every room.
                  </p>
                </div>

                <div className="col-12 col-md-6">
                  <h5 style={{ color: "#2b3e34" }} className="fw-bold mb-2">
                    <FontAwesomeIcon icon={faAward} className="me-2" />
                    Customer Satisfaction
                  </h5>
                  <p className="text-white mb-0">We work closely with our customers to deliver furniture that fits their style, needs, and space perfectly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Product; 