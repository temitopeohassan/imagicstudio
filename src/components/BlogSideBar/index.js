import React from 'react';
import  '../../assets/css/responsive.css';
import  '../../assets/css/main.css';
import  '../../assets/css/style.css';



const BlogSideBar = () => {



    return (

        <>
  <div className="col-md-3">
            <div className="side-bar"> 
              

              <h5 className="font-alegreya ">Categories</h5>
              <ul className="cate bg-defult">
                <li><a href="#.">SEO Services <span>(10)</span></a></li>
                <li><a href="#.">PayPerClick<span>(20)</span></a></li>
                <li><a href="#.">Social Media<span>(28)</span></a></li>
                <li><a href="#.">KeyWord Analytic<span>(18)</span></a></li>
                <li><a href="#.">Webdesigning<span>(09)</span></a></li>
                <li><a href="#.">Developing<span>(32)</span></a></li>
                <li><a href="#."><span>View All <i className="fa fa-long-arrow-right"></i></span></a></li>
              </ul>
              

             
            </div>
          </div>
  
        </>

    

     );

    };

export default BlogSideBar;
