import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";
import usePageTitle from "../hooks/UsePageTitle";
import LoadingSpinner from "./LoadingSpinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart, faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import { useCart } from "../Context/CartContext";
import { useLiked } from "../Context/LikedContext";

const ProductDetails = () => {
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleLiked, isLiked } = useLiked();

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:5000/api/products/${id}`,
        );

        setProduct(response.data.data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    Swal.fire({
      icon: "success",
      title: "Added to Cart",
      text: `${product.title} added successfully!`,
      confirmButtonColor: "#2b3e34",
    });
  };

  const handleToggleLike = () => {
    toggleLiked(product);
    if (isLiked(product.id)) {
      Swal.fire({
        icon: "success",
        title: "Removed from Liked",
        text: `${product.title} removed from liked!`,
        confirmButtonColor: "#2b3e34",
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false
      });
    } else {
      Swal.fire({
        icon: "success",
        title: "Added to Liked",
        text: `${product.title} added to liked!`,
        confirmButtonColor: "#2b3e34",
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false
      });
    }
  };

  usePageTitle(`${product.title} Details`);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <section className="container d-flex justify-content-center align-items-center py-4 mb-4">
  <div className="row w-100 align-items-center">
        <h1 className="mb-5 mt-3 text-center">{product.title}</h1>

   
    <div className="col-12 col-md-6 mb-4 mb-md-0 d-flex justify-content-center">
      <div className="card p-0 border-0">
        <img src={product.image} alt={product.title} className="img-fluid rounded-4" style={{maxHeight: "500px",objectFit: "cover",}}/>
      </div>
    </div>


    <div className="col-12 col-md-6 mt-4 text-center">
      <div style={{ color: '#2b3e34' }}>
        <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
          <h3 className="mb-3">{product.title}</h3>
          <button onClick={handleToggleLike} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <h5>
              <FontAwesomeIcon icon={isLiked(product.id) ? solidHeart : regularHeart} size="lg" color={isLiked(product.id) ? "#540606" : "#2b3e34"}/>
            </h5>
          </button>
        </div>
        <span className='badge mb-3' style={{backgroundColor:'#540606'}}>{product.category}</span>
        <p className="text-muted">{product.description}</p>
        <h4 className="mb-4">${product.price}</h4>
      </div>

      <div className="d-flex justify-content-center mb-4 flex-wrap gap-3">
        <button className="btn rounded-5 px-4" style={{ backgroundColor: "#2b3e34", color: "white" }} onClick={handleAddToCart}><FontAwesomeIcon icon={faCartShopping} /> Add to Cart</button>

        <Link to="/products" className="btn rounded-5 px-5" style={{ backgroundColor: '#b0a08d', color: 'white' }}>Back</Link>
      </div>
    </div>

  </div>
</section>
    </>
  );
};

export default ProductDetails;
