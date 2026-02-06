import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import qrCode from '../assets/qrcode.jpg'; 
import './style.css'
const Contact = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4 mt-5 py-5">Contactez-nous.</h2>
      
      <div className="row">
        
       
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31415.123456789!2d47.5079!3d-18.8792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f7f3a2b1234567%3A0xabcdef123456789!2sAntananarivo!5e0!3m2!1sfr!2smg!4v1670000000000!5m2!1sfr!2smg"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

       
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100 d-flex flex-column align-items-center justify-content-center p-4">
            <img
              src={qrCode}
              alt="QR Code"
              style={{ width: '200px', height: '200px', marginBottom: '20px' }}
            />
            <p className="fw-bold">Scannez le QR Code pour nous contacter</p>
            <a
              href="https://facebook.com/ismael.jean.179045" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-3"
            >
              <i className="bi bi-facebook me-2"></i> Page Facebook Admin
            </a>
          </div>
        </div>
      </div>

      <a
        href="https://web.facebook.com/profile.php?id=100083100673993" 
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary rounded-circle"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px'
        }}
      >
        <i className="bi bi-messenger"></i>
      </a>
    </div>
  );
};

export default Contact;
