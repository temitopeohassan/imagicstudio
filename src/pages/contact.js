import React  from 'react';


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
     
          <div className="col-md-4">
            <div id="map"></div>
          </div>
          
          <div className="col-md-8">
            <h3 className="font-alegreya margin-top-50">Get In Touch With Us</h3>
            <div className="contact-form"> 
            
              <div role="form" id="contact_form" className="contact-form" method="post" onSubmit="return false">
                <ul className="row">
                  <li className="col-sm-6">
                    <label>*NAME
                      <input type="text" className="form-control" name="name" id="name" placeholder="" />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>*EMAIL
                      <input type="text" className="form-control" name="email" id="email" placeholder="" />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>PHONE
                      <input type="text" className="form-control" name="company" id="company" placeholder="" />
                    </label>
                  </li>
                  <li className="col-sm-6">
                    <label>SUBJECT
                      <input type="text" className="form-control" name="website" id="website" placeholder="" />
                    </label>
                  </li>
                  <li className="col-sm-12">
                    <label>*MESSAGE
                      <textarea className="form-control" name="message" id="message" rows="5" placeholder=""></textarea>
                    </label>
                  </li>
                  <li className="col-sm-12 no-margin">
                    <button type="submit" value="submit" className="btn" id="btn_submit" onClick="proceed();">SEND NOW</button>
                  </li>
                </ul>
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
              <li className="col-sm-4"> <i className="fa fa-map-marker"></i>
                <h4 className="font-alegreya">Visit Us</h4>
                <p>Suite D222 Ikota Shopping Complex,  
                Ajah, Ibeju-Lekki, Lagos</p>
              </li>
              <li className="col-sm-4"> <i className="fa fa-clock"></i>
                <h4 className="font-alegreya">Working Hours</h4>
                <p>Mon - Fri : 9:00 AM - 9:00 PM</p>
                <p>Sat : 9:00 AM - 2:00 PM</p>
              </li>
              <li className="col-sm-4"> <i className="fa fa-phone"></i>
                <h4 className="font-alegreya">Call Us</h4>
                <p>(+234)08186284173</p>
               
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
