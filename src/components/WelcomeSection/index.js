import Banner1 from '../../assets/images/icon-1.png';
import Banner2 from '../../assets/images/icon-2.png';
import Banner3 from '../../assets/images/icon-3.png';
import Banner4 from '../../assets/images/icon-4.png';

function WelcomeSection() {
  return (
     <>
 <section className="light-gray-bg solution padding-top-100 padding-bottom-100">
      <div className="container"> 
        

        <div className="heading-block text-center margin-bottom-80">
          <h2>Welcome To iMagic Studio</h2>
          <span>iMagic Studio is a full-service digital marketing and software development company based in Nigeria. We offer a wide range of services to help businesses grow their online presence and achieve their goals</span> </div>
        <ul className="row text-center">
          

          <li className="col-md-3"> <img src={Banner1} alt="" />
            <h6>Website Design & Development</h6>
            <p>We design and develop custom websites that are tailored to the specific needs of your business. We use the latest technologies and design principles to create beautiful, responsive, and user-friendly websites.</p>
          </li>
          

          <li className="col-md-3"> <img src={Banner2} alt="" />
            <h6>Digital Marketing</h6>
            <p>DWe provide a range of digital marketing services including search engine optimization (SEO), social media marketing, pay-per-click advertising, email marketing, and more.</p>
          </li>
          

          <li className="col-md-3"> <img src={Banner3} alt="" />
            <h6>Writing Services</h6>
            <p>We provide a range of writing services, including content creation, copywriting, blog writing, and more. Our team of experienced writers can help you create high-quality, engaging content that resonates with your audience.</p>
          </li>
          

          <li className="col-md-3"> <img src={Banner4} alt="" />
            <h6>Digital Consultancy</h6>
            <p>We provide digital consultancy services to help businesses understand the digital landscape and develop strategies to achieve their goals. Graphic Design: We create visually appealing graphics and design elements for your business, such as logos, brochures, flyers, and more.</p>
          </li>
        </ul>
      </div>
    </section>
    </>
  );
}

export default WelcomeSection;