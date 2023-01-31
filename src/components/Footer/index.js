import React from 'react';
import  '../../assets/css/responsive.css';
import  '../../assets/css/main.css';
import  '../../assets/css/style.css';
import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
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
            <ul class="links">
           
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/about"> ABOUT </Link></li>
            <li><Link to="/services"> SERVICES </Link></li>
            <li><Link to="/quote"> QUOTE</Link></li>
            <li><Link to="/blog"> BLOG </Link></li>
            <li><Link to="/contact"> CONTACT</Link></li>
            </ul>
            </p>
            
			
          </div>
          
          
          <div className="col-md-4">
            <h6>Contact Us </h6>
            <div className="news-letter">
				
        <ul class="personal-info">
              <li> <i className="fa fa-map-marker"></i>Suite D222 Ikota Shopping Complex,  
                Ajah, Ibeju-Lekki, Lagos</li>
              <li> <i className="fa fa-envelope"></i>hello@imagicstudio.co</li>
              <li><i className="fa fa-phone"></i> (+234)09112972377 </li>
            </ul>
				<ul className="social_icons aling-left">
              <li>
								<Link to="https://www.instagram.com/imagicstudioco" target="_blank" rel="noreferrer" title="Instagram">
								<FaInstagram />
								</Link>
							</li>
							<li>
								<Link to="https://facebook.com/imagicstudioco" target="_blank" rel="noreferrer" title="Facebook">
									<FaFacebookF />
								</Link>
							</li>
						
							<li>
								<Link to="https://twitter.com/imagicstudioco" target="_blank" rel="noreferrer" title="Twitter">
									<FaTwitter />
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