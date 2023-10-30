import React from 'react';
import  '../../assets/css/responsive.css';
import  '../../assets/css/main.css';
import  '../../assets/css/style.css';
import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaMapMarker } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa';
import img from '../../assets/images/logo-footer.png';





const Footer = () => {

    return (

     <>
<footer>
   
    <div className="footer-info">
      <div className="container">
        <div className="row"> 
          
          <div className="col-md-4"> <img className="margin-bottom-30" src={img} alt="" />
            <p>iMagic Studio is a digital marketing and software development company based in Nigeria.

Founded in 2004, we have over a decade of experience in helping businesses of all sizes to achieve their online goals.<Link to="/about">Read More</Link></p>
            
          </div>
          
          <div className="col-md-4">
            <h6>Quick Links</h6>
            <p>
            <ul className="links">
           
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/about"> ABOUT </Link></li>
            <li><Link to="/services"> SERVICES </Link></li>
            <li><Link to="/blog" target="_blank" rel="noreferrer"> BLOG </Link></li>
            <li><Link to="/contact"> CONTACT</Link></li>
            </ul>
            </p>
            
			
          </div>
          
          
          <div className="col-md-4">
            <h6>Contact Us </h6>
            <div className="news-letter">
				
        <ul className="personal-info">
              <li> <FaMapMarker /> Suite D222 Ikota Shopping Complex,  
                Ajah, Ibeju-Lekki, Lagos</li>
              <li> <FaEnvelope /> hello@imagicstudio.co</li>
              <li><FaPhone /> (+234)09112972377 </li>
            </ul>
				<ul className="social_icons aling-left">
              <li>
								<Link to="/instagram" target="_blank" rel="noreferrer" title="Instagram">
								<FaInstagram />
								</Link>
							</li>
							<li>
								<Link to="/facebook" target="_blank" rel="noreferrer" title="Facebook">
									<FaFacebookF />
								</Link>
							</li>
						
							<li>
								<Link to="/twitter" target="_blank" rel="noreferrer" title="Twitter">
									<FaTwitter />
								</Link>
							</li>
              
              <li>
								<Link to="/linkedin" target="_blank" rel="noreferrer" title="Linkedin">
									<FaLinkedin />
								</Link>
							</li>
            </ul>
            </div>
        </div>
      </div>
    </div></div>
    
     
    <div className="rights">
      <div className="container">
        <p>Copyright © 2004 - 2023  iMagic Studio. All Rights Reserved.</p>
      </div>
    </div>
  </footer>

     </>
);

    };


export default Footer;