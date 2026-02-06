import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css/animate.min.css';
import './style.css';

const Home = () => {

  const [showBtn, setShowBtn] = useState(false);

  // détecter le scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // hiakatra any ambony
  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      <header
        className="d-flex flex-column justify-content-center align-items-center text-white text-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('/src/assets/2.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100vh',
        }}
      >
        <h1 className="display-4 fw-bold mb-3 text-white animate__animated animate__backInDown">
          Bienvenue chez <span className='text-primary'>Ismael Fotografia</span>.
        </h1>

        <h4 className="lead mb-3 text-white animate__animated animate__backInUp">
          *** Photo-Vidéo-Drone ***
        </h4>

        <p className="lead mb-4 fs-5 animate__animated animate__backInUp">
          Découvrez nos services et profitez de nos offres exclusives.<br />
          Nous sommes là pour vous aider à réaliser vos rêves.<br />
          Que ce soit mariage, anniversaire, shooting-photo ou tout autres evenements ...
        </p>

        <div className='animate__animated animate__backInUp'>
          <a href="/about.html" className="btn btn-outline-light btn-lg me-3">
            En savoir plus
          </a>
          <a href="/contact.html" className="btn btn-primary btn-lg">
            Contactez-nous
          </a>
        </div>
      </header>

      
      {showBtn && (
        <button
          onClick={goTop}
          className="btn btn-primary position-fixed"
          style={{
            bottom: "30px",
            right: "30px",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            zIndex: 999
          }}
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}
    </>
  );
};

export default Home;
