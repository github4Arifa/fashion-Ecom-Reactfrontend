import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faArrowRight,faCopyright} from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  return (
    <>
   
      <div className="container-fluid my-4 bg-light p-4">
        <div className="row gy-4 justify-content-between">
          
          {/* Account */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="fw-bold mb-3">Account</h5>
            <button className="btn w-100 text-start">Log in</button>
            <button className="btn w-100 text-start">Sign up</button>
            <button className="btn w-100 text-start">Redeem a Gift Card</button>
          </div>

          {/* Company */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="fw-bold mb-3">Company</h5>
            <button className="btn w-100 text-start">About</button>
            <button className="btn w-100 text-start">Environmental Initiatives</button>
            <button className="btn w-100 text-start">Factories</button>
            <button className="btn w-100 text-start">DEI</button>
            <button className="btn w-100 text-start">Careers</button>
            <button className="btn w-100 text-start">International</button>
            <button className="btn w-100 text-start">Accessibility</button>
          </div>

          {/* Get Help */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="fw-bold mb-3">Get Help</h5>
            <button className="btn w-100 text-start">Help Center</button>
            <button className="btn w-100 text-start">Return Policy</button>
            <button className="btn w-100 text-start">Shipping Info</button>
            <button className="btn w-100 text-start">Bulk Orders</button>
          </div>

          {/* Contact */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-2">
            <h5 className="fw-bold mb-3">Contact</h5>
            <button className="btn w-100 text-start">Facebook</button>
            <button className="btn w-100 text-start">Instagram</button>
            <button className="btn w-100 text-start">Twitter</button>
            <button className="btn w-100 text-start">Affiliates</button>
            <button className="btn w-100 text-start">Our Stores</button>
          </div>

          {/* Newsletter / Email */}
          <div className="col-12 col-sm-8 col-md-6 col-lg-3">
            <div className="input-group">
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
                aria-label="Email Address"
              />
              <button className="btn btn-dark" type="button">
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </div>
        </div>
    
    




<div className="container">
        {/* Responsive Footer Links */}
        <ul className="navbar-nav flex-wrap flex-row justify-content-center text-center">
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Privacy Policy
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Terms of Service
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Do Not Sell or Share My Information
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              CS Supply Chain Transparency
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Vendor Code of Conduct
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Sitemap Pages
            </a>
          </li>
          <li className="nav-item mx-3 my-2">
            <a className="nav-link active" href="#">
              Sitemap Products
            </a>
          </li>
        </ul>

        {/* Copyright */}
        <div className="text-center mt-3">
          <FontAwesomeIcon icon={faCopyright} /> 2025 All Rights Reserved
        </div>
      </div>
        </div>  {/*closing container-fluid */}
    </>
  )
}

export default Footer
