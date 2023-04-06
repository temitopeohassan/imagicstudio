import React, { useState } from "react";
import { FaMapMarker } from 'react-icons/fa';
import { FaPhone } from 'react-icons/fa';
import { FaClock } from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const Contact = () => {
  

const [fullName, setFullName] = useState('');
const [email, setEmail] = useState('');
const [phone, setPhone] = useState('');
const [subject, setSubject] = useState('');
const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);



  const handleSubmit = (event) => {
        event.preventDefault();
    console.log(fullName, email, phone, subject, message);
    if (!fullName || !email || !phone || !subject || !message) {
      return toast.error('Please fill name, email, phone, subject and message');
    }
    try {
      setLoading(true);
      const { data } =  axios.post(`https://contact-api-vert.vercel.app/`, {
        fullName, email, phone, subject, message,
      });
      setLoading(false);
      toast.success(data.message);
    } catch (err) {
      setLoading(false);
      toast.error(
        err.response && err.response.data.message
          ? err.response.data.message
          : err.message
      );
    }

    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
 };


    return (

        <>
        
          		<section className="sub-banner">
      <ToastContainer position="bottom-center" limit={1} />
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
                          <form id="contact_form"  className="contact-form" method="post" onSubmit={handleSubmit}>
                          <ul className="row">
                            <li className="col-sm-6">
                              <label>*NAME
                                <input
                                  type="text"
                                  name="fullName"
                                  value={fullName}
                                    onChange={event => setFullName(event.target.value)}
                                  placeholder="John Doe"
                                />
                              </label>
                            </li>
                            <li className="col-sm-6">
                              <label>*EMAIL
                                <input
                                  type="text"
                                  name="email"
                                  value={email}
                                    onChange={event => setEmail(event.target.value)}
                                  placeholder="user@company.com"
                                />
                              </label>
                            </li>
                            <li className="col-sm-6">
                              <label>PHONE
                                <input
                                  type="text"
                                  name="phone"
                                  value={phone}
                                    onChange={event => setPhone(event.target.value)}
                                  placeholder="011-234-5678"
                                />
                              </label>
                            </li>
                            <li className="col-sm-6">
                              <label>SUBJECT
                                <input
                                  type="text"
                                  name="subject"
                                  value={subject}
                                    onChange={event => setSubject(event.target.value)}
                                  placeholder="Message Title"
                                />
                              </label>
                            </li>
                            <li className="col-sm-12">
                              <label>*MESSAGE
                                <textarea
                                  name="message"
                                  value={message}
                                    onChange={event => setMessage(event.target.value)}
                                  placeholder="Message"
                                />
                              </label>
                            </li>
                            <li className="col-sm-12 no-margin">
                             <button disabled={loading} type="submit">
              {loading ? 'Sending...' : 'Submit'}
            </button>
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