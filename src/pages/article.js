import React  from 'react'; 
import  '../assets/css/responsive.css';
import  '../assets/css/main.css';
import  '../assets/css/style.css';

import { Link } from 'react-router-dom';
import avatar from '../assets/images/avatar-1.png';
import blogImg1 from '../assets/images/blog-img-1.jpg';




const Article = () => {

    return (

        <>
  <section className="sub-banner">
    <div className="container">
      <div className="position-center-center">
        <h2>Blog Article</h2>
      

      </div>
    </div>
  </section>
 <div id="content">

  <article className="margin-bottom-50"> <Link to="#"> <img className="img-responsive" src={blogImg1}  alt="" /> </Link>
              <div className="news-detail">
                <div className="row">
                  <div className="col-md-3 text-center">
                    <div className="avatar"> <img className="img-circle" src={avatar}  alt="" /> </div>
                    <p>28 Sep 2017 </p>
                    <p><i className="fa fa-comment"></i>03 </p>
                  </div>
                  <div className="col-md-9"> <Link to="#.">Data Traffic Conversion</Link>
                    <p>The weather started getting rough - the tiny ship was tossed. If not for the courages of the fearless for crew the Minnow would be lost. the Minnow woulds be lost. Just two good ol' boys Wouldn't change if they could. Fightin' the system like a true modern day Robin Hood. They call him Flipper Flipper faster flying there-under under the sea. Now the world don't move to the beat of just one drum. <br />
                      <br />
                      The movie star the professor and Mary Ann here on Gilligans Isle. Come and dance on our floor. Take a step that is new. We've a loveable space that needs your face threes company too! That this group would somehow form a family that's the way we all became the Brady Bunch. </p>
               
                    <p>The movie star the professor and Mary Ann here on Gilligans Isle. Come and dance on our floor. Take a step that is new. We've a loveable space that needs your face threes company too! That this group would somehow form a family that's the way we all became the Brady Bunch.</p>
                  </div>
                </div>
              </div>
            </article>
            
    </div>
  
        </>

    

     );

    };

export default Article;