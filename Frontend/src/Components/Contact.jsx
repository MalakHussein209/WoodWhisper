import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import usePageTitle from "../hooks/UsePageTitle";
import LoadingSpinner from "./LoadingSpinner";
import Swal from "sweetalert2";
import axios from "axios";

function Contact() {
  const [loading, setLoading] = useState(true);
  const [formValue, setFormValue] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  usePageTitle("Contact");

  

  const handleInputChange = (e) => {
    setFormValue({ ...formValue, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formValue.name.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please enter your name",
        confirmButtonColor: "#2b3e34",
      });
      return;
    }

    if (!formValue.email.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please enter your email",
        confirmButtonColor: "#2b3e34",
      });
      return;
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formValue.email)) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please enter a valid email address",
        confirmButtonColor: "#2b3e34",
      });
      return;
    }

    if (!formValue.message.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Please enter your message",
        confirmButtonColor: "#2b3e34",
      });
      return;
    }

    try {
      // Send to backend
      await axios.post('http://localhost:5000/api/contact/submit', formValue);
      
      // Success message
      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Thank you for contacting us. We will get back to you soon!",
        confirmButtonColor: "#2b3e34",
      });

      // Reset form
      setFormValue({ name: "", email: "", message: "" });
    } catch (error) {
      console.error('Contact submission error:', error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Failed to send message. Please try again.",
        confirmButtonColor: "#2b3e34",
      });
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }
  return (
    <>
      <section style={{ backgroundColor: "#f5f5f5",minHeight:'100vh' }}>
        <div className="container">
          <div className="row ">



            <div className="d-flex flex-column align-items-center text-center mt-3" style={{ color: "#2b3e34" }}>
              <h5 className="mt-5">Contact us</h5>
              <h2>Get in touch with us</h2>
              <p className="mb-5">
                Fill out the form below or schedule a meeting with us at your
                convenience
              </p>

              <div className="container">
                <div className="row text-center border-bottom pb-4 g-4">
                  <div className="col-12 col-md-4">
                    <h5 className="mb-2">
                      <FontAwesomeIcon icon={faPhone} size="lg" />
                    </h5>
                    <p className="mb-1">+1234 567 8900</p>
                    <p className="mb-0">+0001 234 56789</p>
                  </div>

                  <div className="col-12 col-md-4">
                    <h5 className="mb-2">
                      <FontAwesomeIcon icon={faEnvelope} size="lg" />
                    </h5>
                    <p className="mb-1">WoodWhisper@gmail.com</p>
                    <p className="mb-0">WoodWhisper00@gmail.com</p>
                  </div>

                  <div className="col-12 col-md-4">
                    <h5 className="mb-2">
                      <FontAwesomeIcon icon={faLocationDot} size="lg" />
                    </h5>
                    <p className="mb-0 text-break">
                      221B Elementary Street, New York, NY
                    </p>
                  </div>
                </div>
              </div>
            </div>




            <div className="container mt-5">
                <div className="row justify-content-center">

                    <div className="col-12 col-md-5 col-lg-4 border-end pe-3 mb-4 mb-md-0">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label style={{ color: '#2b3e34' }} htmlFor="name" className="fw-bold">Name</label>
                            <input type="text" name="name" id="name" placeholder="Enter Your Name" className="form-control" value={formValue.name} onChange={handleInputChange} />
                        </div>
                        <div className="mb-3">
                            <label style={{ color: '#2b3e34' }} htmlFor="email" className="fw-bold">Email</label>
                            <input type="email" name="email" id="email" placeholder="Enter Your Email" className="form-control" value={formValue.email} onChange={handleInputChange} />
                        </div>
                        <div className="mb-3">
                            <label style={{ color: '#2b3e34' }} htmlFor="message" className="fw-bold">Message</label>
                            <textarea name="message" id="message" placeholder="Enter Your Message" className="form-control" value={formValue.message} onChange={handleInputChange} rows="4"></textarea>
                        </div>
                        <button type="submit" className="btn rounded-5 px-3 mt-3" style={{ backgroundColor: '#2b3e34', color: 'white' }}>Send Your Request</button>
                    </form>
                    </div>

                    <div className="col-12 col-md-5 col-lg-4 ms-md-4 mb-5" style={{ color: '#2b3e34' }}>
                        <h5 className="fw-bold mb-4">With our services you can</h5>
                        <h6 className="my-2"><FontAwesomeIcon icon={faCircleCheck} /> Discover premium handcrafted furniture</h6>
                        <h6 className="my-2"><FontAwesomeIcon icon={faCircleCheck} /> Transform your home with elegant designs</h6>
                        <h6 className="my-2"><FontAwesomeIcon icon={faCircleCheck} /> Enjoy long-lasting quality and comfort</h6>
                        <h6 className="my-2"><FontAwesomeIcon icon={faCircleCheck} /> Create a warm and stylish living space</h6>
                    </div>
                </div>
            </div>



          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
