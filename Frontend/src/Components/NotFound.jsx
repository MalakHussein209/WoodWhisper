import React from 'react'
import notfound from '../Images/notfound2.jfif'
import '../css/notfound.css'
import usePageTitle from '../hooks/UsePageTitle';

function NotFound() {
    usePageTitle("Not Found");
  return (
    <>
      <div className="container d-flex justify-content-center align-items-center text-center px-3" style={{ minHeight: "100vh" }}>
        <div className="w-100">
          
          <img src={notfound} alt="Notfound" className="rounded-3 mb-3 img-fluid notfound-img"/>
          <h3 className="fw-bold mt-3 main-title">Error 404: Page not found!</h3>
          <h6 className="sub-text">We've looked everywhere but couldn't find the page you were looking for.</h6>
          <a href="/" className="btn rounded-5 mt-3 px-4 py-2 home-btn">Go to Home Page</a>

        </div>
      </div>
    </>
  )
}

export default NotFound