


import React from "react";
import { FaMapMarker } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';


const Contact = () => {
  


    return (

        <>
        
          		<section className="sub-banner">
                
              <div className="container">
                <div className="position-center-center">
                  <h2>Contact</h2>
                  
                </div>
              </div>
            </section>
          <div id="content"> 
            <section className="contact-us light-gray-bg">
                <div className="container-fluid">
                  <div className="row">
  </div>
                    </div>                    
                
            </section>



              <section className="contact-info padding-top-80 padding-bottom-80">
                  <div className="container">
                    <div className="row">
                      <div className="col-md-4">
                        <h3 className="font-alegreya margin-top-30">Contact Us</h3>
                      </div>
                      <div className="col-md-8">
                        <ul className="row">
                          <li className="col-sm-4"> <FaMapMarker />
                            <h4 className="font-alegreya">Visit Us</h4>
                            <p>Suite D222 Ikota Shopping Complex,  
                            Ajah, Ibeju-Lekki, Lagos</p>
                          </li>
                          <li className="col-sm-4"> <FaClock />
                            <h4 className="font-alegreya">Working Hours</h4>
                            <p>Mon - Fri : 9:00 AM - 9:00 PM</p>
                            <p>Sat : 9:00 AM - 2:00 PM</p>
                          </li>
                          <li className="col-sm-4"> <FaPhone />
                            <h4 className="font-alegreya">Call Us</h4>
                            <p>(+234)09112972377</p>
                           
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
          </div>

      </>
      );

    };

export default Contact;