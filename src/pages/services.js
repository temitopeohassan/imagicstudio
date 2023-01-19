import React  from 'react';
import process from "../assets/images/process.jpg";
import services from "../assets/images/services.jpg";
import spacer from "../assets/images/spacer.jpg";

const Services = () => {

    return (

        <>
  <section className="sub-banner">
    <div className="container">
      <div className="position-center-center">
        <h2>Services</h2>
      

      </div>
    </div>
  </section>
  <div id="content"> 
  <section className="intro padding-top-100 padding-bottom-100">
      <div className="container"> 
      
        <div className="heading-block text-center margin-bottom-80">
          <h2>What We Do</h2>
          <span>Do you want to improve the online visibility of your brand and  to your website?</span> </div>
        
      
        <div className="row">
          <div className="col-md-6"> 
            
            <div className="heading-block text-left margin-bottom-20">
              <h2>We Improve your online performance</h2>
              <p>iMagic Studio is a full-service digital marketing and software development company based in Nigeria. We offer a wide range of services to help businesses grow their online presence and achieve their goals.
</p><p>Our services include:
</p>
            </div>
    
            <ul className="row list-what-we">
              <li className="col-sm-6">
                <h6>Digital Marketing</h6>
                <hr/>
                <p>We provide a range of digital marketing services including search engine optimization (SEO), social media marketing, pay-per-click advertising, email marketing, and more.</p>
              </li>
              <li className="col-sm-6">
                <h6>Website Design & Development</h6>
                <hr/>
                <p>We design and develop custom websites that are tailored to the specific needs of your business. We use the latest technologies and design principles to create beautiful, responsive, and user-friendly websites.</p>
              </li>
              <li className="col-sm-6">
                <h6>Software Development</h6>
                <hr/>
                <p>We specialize in developing custom software applications for businesses of all sizes. We have experience in developing applications for various industries, including healthcare, finance, retail, and more.</p>
              </li>
              <li className="col-sm-6">
                <h6>Mobile App Development</h6>
                <hr/>
                <p>We design and develop mobile apps for iOS and Android platforms, that are tailored to the specific needs of your business.</p>
              </li>
                   <li className="col-sm-6">
                <h6>E-commerce Solutions</h6>
                <hr/>
                <p>We design and develop e-commerce websites and mobile apps that are tailored to the specific needs of your business.</p>
              </li>
                <li className="col-sm-6">
                <h6>Blockchain Development</h6>
                <hr/>
                <p>Our team of experienced blockchain developers can help you create smart contracts, develop decentralized applications, and create non-fungible tokens (NFTs) to meet your business needs.
</p>
              </li>
              <li className="col-sm-6">
                <h6>Writing Services</h6>
                <hr/>
                <p>We provide a range of writing services, including content creation, copywriting, blog writing, and more. Our team of experienced writers can help you create high-quality, engaging content that resonates with your audience.</p>
              </li>
            
                   <li className="col-sm-6">
                <h6>Audio Visual Production Services</h6>
                <hr/>
                <p>We provide audio and visual production services to help you create engaging, high-quality videos, animations, and other audio-visual content.</p>
              </li>
              <li className="col-sm-6">
                <h6>Digital Consultancy</h6>
                <hr/>
                <p>We provide digital consultancy services to help businesses understand the digital landscape and develop strategies to achieve their goals.
Graphic Design: We create visually appealing graphics and design elements for your business, such as logos, brochures, flyers, and more.</p>
              </li>
            
           
            
            </ul>
            <p>We are committed to providing high-quality services to our clients and we strive to exceed their expectations. If you are looking for a digital marketing and software development company in Nigeria, look no further than iMagic Studio.</p>
          </div>
          
       
          <div className="col-md-6"> <img className="img-responsive" src={services} alt=" "/><img className="img-responsive" src={spacer} alt=" "/> <img className="img-responsive" src={process} alt=" "/>  </div>
        </div>
      </div>
    </section>
    </div>
        </>

    

     );

    };

export default Services;