import React  from 'react';
import  '../assets/css/responsive.css';
import  '../assets/css/main.css';
import  '../assets/css/style.css';
import ipad from '../assets/images/ipad.jpg';
import workFolowImg from '../assets/images/work-folow-img.jpg';
import flowIcon1 from '../assets/images/flow-icon-1.png';
import flowIcon2 from '../assets/images/flow-icon-2.png';
import flowIcon3 from '../assets/images/flow-icon-3.png';
import flowIcon4 from '../assets/images/flow-icon-4.png';




const About = () => {

    return (

        <>
     
	 <section className="sub-banner">
    <div className="container">
      <div className="position-center-center">
        <h2>About</h2>
      
      </div>
    </div>
  </section>
  
  <div id="content"> 
	 <section className="front-page padding-top-100 padding-bottom-100">
  <div className="container">
    <div className="row">
      <div className="col-md-6"> <img className="img-responsive margin-top-30" src={ipad} alt=" " /> </div>
      <div className="col-md-6"> 
        
        <div className="heading-block text-left margin-bottom-20">
          <h2>About Us</h2>
			<p>iMagic Studio is a digital marketing and software development company based in Nigeria.</p>
<p>Founded in 2004, we have over a decade of experience in helping businesses of all sizes to achieve their online goals. Our team of experts specializes in a wide range of services including website design and development, search engine optimization, social media marketing, and software development. </p>
<p>With a passion for innovation and a commitment to delivering results, we work closely with our clients to understand their unique needs and develop effective strategies to help them succeed.</p>
				<p>Whether you're looking to increase your online presence, drive more traffic to your website, or develop custom software solutions, iMagic Studio has the skills and expertise to help you achieve your goals.</p>
        </div>
        
        
        
        
    </div>
  </div>
  </div>
</section>

  <section className="flow-work padding-top-80 padding-bottom-80">
      <div className="container"> 
        

        <div className="heading-block text-center margin-bottom-80">
          <h2>Our Process </h2>
          <span className="intro-style">We have adopted an easy to follow work flow  </span> </div>
        <div className="text-center"> <img src={workFolowImg} alt=" " /> </div>
        <ul className="row padding-left-50 padding-right-50">
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon1} alt="" /> </div>
          <h6>Discovery</h6>
            <p>The initial thing to consider in the process is learning what the problem is, adequately defining the problem is a crucial first step </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon2} alt="" /> </div>
            <h6>Design</h6>
            <p>With this knowledge, we brainstorm ideas in search of what would be appropriate for the  specific situation  we are facing </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon3} alt="" /> </div>
            <h6>Develop</h6>
            <p>Which ever idea is selected and approved by the client is built and tested to ensure everything is working as it should   </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon4} alt="" /> </div>
            <h6>Deploy</h6>
            <p>After adequate testing we launch the solution </p>
          </li>
        </ul>
      </div>
    </section>
    


			
</div>
        </>

    

     );

    };

export default About;