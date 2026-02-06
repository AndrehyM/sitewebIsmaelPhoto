import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import 'animate.css/animate.min.css';

import photo1 from '../assets/ISM_1772.jpg';
import photo2 from '../assets/DCM_3178.jpg';
import photo3 from '../assets/1.jpg';
import photo4 from '../assets/ISM_1969.jpg';
import photo5 from '../assets/FIANC_6.JPG';
import photo6 from '../assets/MPA-Dec-228.jpg';
import photo8 from '../assets/DCM_3184.jpg';
import photo9 from '../assets/FIANC -Dec-3.jpg';
import photo10 from '../assets/ISM_1981.jpg';
import photo11 from '../assets/FIANC -Dec-149.jpg';
import photo12 from '../assets/MPA-Dec-127.jpg';

const photos = [
  { src: photo1, category: 'shoot', title: 'Shooting-photos',etoi:'*****' },
  { src: photo2, category: 'mariage', title: 'Mariage ' ,etoi:'*****'},
  { src: photo3, category: 'autres', title: 'Details' ,etoi:'*****'},
  { src: photo4, category: 'shoot', title: 'Shooting-photos' ,etoi:'*****'},
  { src: photo5, category: 'mariage', title: 'Mariage',etoi:'*****' },
  { src: photo6, category: 'autres', title: 'Anniversaire ' ,etoi:'*****'},
  { src: photo8, category: 'mariage', title: 'Mariage ' ,etoi:'*****'},
  { src: photo9, category: 'autres', title: 'Details' ,etoi:'*****'},
  { src: photo10, category: 'shoot', title: 'Shooting-photos' ,etoi:'*****'},
  { src: photo11, category: 'autres', title: 'Photos préparation' ,etoi:'*****'},
  { src: photo12, category: 'autres', title: 'Confirmation ' ,etoi:'*****'},
];

const Extrait = () => {

  const [filter, setFilter] = useState('tout');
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

  const filteredPhotos =
    filter === 'tout'
      ? photos
      : photos.filter((p) => p.category === filter);

  return (
    <div className="container py-5 mt-5">
      <h2 className="text-center fw-bold mt-5 animate__animated animate__fadeInDown">
        Extraits Photos.
      </h2>

      <p className="text-center animate__animated animate__fadeInDown">
        Voici quelques cliques photos prise par Ismael fotografia :
      </p>

      
      <div className="d-flex justify-content-center mb-4 animate__animated animate__backInLeft">
        {['tout', 'shoot', 'mariage', 'autres'].map((cat) => (
          <button
            key={cat}
            className={`btn mx-2 ${
              filter === cat ? 'btn-dark' : 'btn-outline-dark'
            }`}
            onClick={() => setFilter(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

    
      <div className="row">
        {filteredPhotos.map((photo, index) => (
          <div
            key={index}
            className="col-md-4 mb-4 animate__animated animate__zoomIn animate__delay-1s"
          >
            <div className="card shadow-sm">
              <img
                src={photo.src}
                alt={photo.title}
                className="card-img-top img-fluid"
                style={{ objectFit: 'cover', height: '550px' }}
              />
              <div className="card-body text-center">
                <p className="fw-bold">{photo.title}</p>
                <p className="fw-bold fs-3 text-primary">{photo.etoi}</p>
              </div>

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

export default Extrait;
