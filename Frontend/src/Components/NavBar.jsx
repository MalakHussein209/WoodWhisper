import React from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faCartShopping,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "../Context/CartContext";
import logo from '../Images/navLogo.png';




function NavBar() {
  const { getTotalItems } = useCart();

  
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          {/* <Link className="navbar-brand fw-bold fs-3" to='/' style={{ color: "#2b3e34" }}>
            WoodWhisper
          </Link> */}
          <Link className="navbar-brand" to='/'>
            <img src={logo} alt='logo' style={{ width: "180px", height:'60px' }} />
          </Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center">
              <li className="nav-item">
                <Link className="nav-link active me-lg-3 fw-bold " aria-current="page" to='/' style={{ color: "#2b3e34" }}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link me-lg-3 fw-bold" to='/Products' style={{ color: "#2b3e34" }}>Products</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link me-lg-3 fw-bold" to='/About' style={{ color: "#2b3e34" }}>About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link me-lg-3 fw-bold" to='/Contact' style={{ color: "#2b3e34" }}>Contact</Link>
              </li>
            </ul>

            <div className="d-flex justify-content-center mt-3 mt-lg-0">
              <h5 className="me-3">
                <Link to='/Liked'  style={{ color: "#2b3e34", textDecoration: 'none' }}>
                  <FontAwesomeIcon icon={faHeart} />
                </Link>
              </h5>
              
              <h5 className="me-3 position-relative">
                <Link to='/ShoppingCart' style={{ color: "#2b3e34", textDecoration: 'none' }}>
                  <FontAwesomeIcon icon={faCartShopping} />
                  {getTotalItems() > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.7em' }}>
                      {getTotalItems()}
                    </span>
                  )}
                </Link>
              </h5>
              <h5 className="me-3">
                <Link to='/SignUp'  style={{ color: "#2b3e34" }}>
                <FontAwesomeIcon icon={faUser} />
                </Link>
              </h5>
            </div>
          </div>
        </div>
      </nav>

    </>
  );
}

export default NavBar;
