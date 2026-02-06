import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'animate.css/animate.min.css';
import logo from '../assets/logos.png'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow fixed-top">
      <div className="container">
        
        <a className="navbar-brand" href="/">
          <img
            src={ logo }
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top img-fluid"
          /> <span className='fs-6'>Ismael Fotografia.</span>
        </a>

        
        <button
          className="navbar-toggler text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list"></i>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-white">
          <li className="nav-item ">
              <a className="nav-link mx-2 text-white" href="/home.html">
                <i className="bi bi-house me-1"></i> Accueil
              </a>
            </li>
            <li className="nav-item ">
              <a className="nav-link mx-2 text-white" href="/about.html">
                <i className="bi bi-info-circle me-1"></i> A propos
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link mx-2 text-white" href="/photo.html">
                <i className="bi bi-images me-1"></i> Extrait photos
              </a>
            </li>
            <li className="nav-item">
              <a className="btn btn-primary p-2 mx-2 " href="/contact.html">
                <i className="bi bi-telephone me-1"></i> Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;