import React, { useState, useRef } from "react";
import { FaMapMarker } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';
import useForm from "../useForm";


const FORM_ENDPOINT = "https://formsubmit.io/send/f661f605-7b69-43a6-9589-6be0cbf2aa61";

const Contact = () => {
    const [formData, setFormData] = useState({
  name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };


 const formElement = useRef(null);
  const additionalData = {
    sent: new Date().toISOString(),
  };

  const { handleSubmit, status } = useForm({
    form: formElement.current,
    additionalData,
  });

  if (status === "success") {
    
  }

  if (status === "error") {
   
  }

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
     
          <div className="col-md-4">
            <div id="map"></div>
          </div>
          
          <div className="col-md-8">
            <h3 className="font-alegreya margin-top-50">Get In Touch With Us</h3>
            <div className="contact-form"> 
            
              <div>
                <form id="contact_form" 
                className="contact-form" 
               
                 action={FORM_ENDPOINT}
                  onSubmit={handleSubmit}
                  method="POST"
                  target="_blank"
                  ref={formElement}
                >
                <ul className="row">
                  <li className="col-sm-6">
                    <label>*NAME
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                      />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>*EMAIL
                      <input
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="user@company.com"
                      />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>PHONE
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="011-234-5678"
                      />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>SUBJECT
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Message Title"
                      />
                    </label>
                  </li>
                  <li className="col-sm-12">
                    <label>*MESSAGE
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Message"
                      />
                    </label>
                  </li>
                  <li className="col-sm-12 no-margin">
                   <button type="submit">Submit</button>
                  </li>
                </ul>
                </form>
              </div>
            </div>
          </div>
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
