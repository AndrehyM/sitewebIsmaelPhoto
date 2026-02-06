import React from 'react'
import logo from '../assets/logos.png'
const Footer = () => {
  return (
    <footer className=' bg-black text-white text-center'>
     <div className="container py-5">
     <div className="row justify-content-center mb-3">
     <div className='col-auto'>
     <img src={ logo } alt='logo' className='mb-3 img-fluid' width={40} height={40}/>
     <p className=" mb-0">Si vous voulez me contactez, voici mes informations:
     </p>
     </div>
     </div>
     <div className="row justify-content-center ">
     <div className='col-auto'>
     <ul className='list-inline'>
     <li className='list-inline-item '><a  href="https://facebook.com/ismael.jean.179045" className='text-decoration-none text-white'><i className='bi bi-facebook fs-4 me-2'></i> Ismael Fotogafia</a></li>
     <li className='list-inline-item'><a   className='text-decoration-none text-white'><i className='bi bi-whatsapp fs-4 me-2'></i>+261 34 13 768 02</a></li>
     <li className='list-inline-item'><a  href="mailto:ismaeljean42@gmail.com" className='text-decoration-none text-white'><i className='bi bi-send-fill fs-4 me-2'></i>ismaeljean42@gmail.com</a></li>
     <li className='list-inline-item'><a   className='text-decoration-none text-white'><i className='bi bi-instagram fs-4 me-2'></i>Ra esma</a></li>
     <li className='list-inline-item'><a   className='text-decoration-none text-white'><i className='bi bi-phone fs-4 me-2'></i>+261 32 56 819 06</a></li>
 
     </ul>
     </div>
     </div>
     <div className="row justify-content-center py-2 ">
     <div className='col-auto'>
     <p className="mb-0">&copy;2026, Andrehy Mivonona.Tous droits réservés.
     </p>
     </div>
     </div>
     </div>
    </footer>
  )
}

export default Footer
