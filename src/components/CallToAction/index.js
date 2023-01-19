
import { Link } from 'react-router-dom';
import  '../../assets/css/style.css';

function CallToAction() {
  return (
   <>
       <section className="bg-parallax text-center padding-top-60 padding-bottom-60" >
      <div className="container">
        <div className="text-center margin-bottom-50">
          <p className="text-white intro-style font-14px">We are a full service SEO agency. Our social media experts can help you establish your business objectives, identify your target audience, create engaging and share-worthy content and finally integrate your social media with all other aspects of your online presence.</p>
        </div>
        <Link to="/quote" className="btn btn-orange">Request A Quote</Link> </div>
    </section>
   </>
  );
}

export default CallToAction;