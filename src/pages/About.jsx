import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css/animate.min.css';
import './style.css';

import photo from '../assets/6.jpg';
import client1 from '../assets/RLN_6496.jpg';
import client2 from '../assets/ISM_1981.jpg';
import client3 from '../assets/MPA-Dec-125.jpg';

const About = () => {

  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBtn(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="container mt-5 py-5">

<h2 className="text-center fw-bold mb-4 mt-5 py-5  animate__animated animate__backInLeft">Qui suis-je?</h2>
      <div className="row align-items-center mb-5 py-5">
     
        <div className="col-lg-5 text-center  animate__animated animate__backInLeft">
          <img
            src={photo}
            alt="Photographe"
            className="img-fluid rounded-4 shadow"
            style={{ maxHeight: "600px", objectFit: "cover" }}
          />
        </div>

        <div className="col-lg-7 py-5  animate__animated animate__backInRight">
          <h1 className="fw-bold mb-3">Ismael Jean</h1>
          <h5 className="text-muted mb-3">Photographe • Vidéo • Drone</h5>

          <p className="lead">
            Passionné par l'image et les émotions humaines, je capture des moments
            uniques : mariage, anniversaire, portrait et événements professionnels.
          </p>

          <a
            href="mailto:ismaeljean42@gmail.com"
            className="btn btn-dark btn-lg mt-3"
          >
             <i className="bi bi-send-fill me-1"></i> Envoyer un email
          </a>
          
        </div>

      </div>

      
      <div className="row text-center my-5 ">
        <div className="col-md-4 shadow-sm rounded-2 animate__animated animate__bounceInUp delay-2s bg-white">
          <h2 className="fw-bold">+200</h2>
          <p className="text-muted">Événements réalisés</p>
        </div>
        <div className="col-md-4 shadow-sm rounded-2 animate__animated animate__bounceInUp delay-1s bg-white">
          <h2 className="fw-bold">+150</h2>
          <p className="text-muted">Clients satisfaits</p>
        </div>
        <div className="col-md-4 shadow-sm rounded-2 animate__animated animate__bounceInUp delay-3s bg-white">
          <h2 className="fw-bold">5 ans</h2>
          <p className="text-muted">Expérience</p>
        </div>
      </div>

      
      <h2 className="text-center fw-bold mb-5">Témoignages Clients</h2>

      <div className="row">
        {[{
          img: client1,
          name: "*** Mirajo ***",
          text: "Photos magnifiques, émotion garantie."
        },{
          img: client2,
          name: "*** Annie ***",
          text: "Portraits incroyables, très pro."
        },{
          img: client3,
          name: "*** Christelle ***",
          text: "Photos événement splendides."
        }].map((client, i)=>(
          <div key={i} className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100 text-center p-3">

              <img
                src={client.img}
                alt={client.name}
                className="rounded-circle mx-auto mb-3"
                style={{width:"120px",height:"120px",objectFit:"cover"}}
              />

              <h5 className="fw-bold">{client.name}</h5>
              <p className="text-muted small">
                "{client.text}"
              </p>

            </div>
          </div>
        ))}
      </div>

      
      {showBtn && (
        <button
          onClick={goTop}
          className="btn btn-dark position-fixed"
          style={{
            bottom: "30px",
            right: "30px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            zIndex: 999
          }}
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}

    </div>
  );
};

export default About;
