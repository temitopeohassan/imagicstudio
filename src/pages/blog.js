import React, { useState } from 'react';
import  '../assets/css/responsive.css';
import  '../assets/css/main.css';
import  '../assets/css/style.css';
import { blogList } from '../config/data';
import EmptyList from '../components/common/EmptyList';
import BlogSideBar from '../components/BlogSideBar';
import BlogList from '../components/Home/BlogList';


const Blog = () => {
  const [blogs] = useState(blogList);
  

 





    return (

        <>
  <section className="sub-banner">
    <div className="container">
      <div className="position-center-center">
        <h2>Our Blog</h2>
     </div>
    </div>
  </section>

   <section className="latest-news blog padding-top-100 padding-bottom-100">
      <div className="container"> 
        

        <div className="row">
          <div className="col-md-9"> 


      {!blogs.length ? <EmptyList /> : <BlogList blogs={blogs} />}
        
          </div>
          
          <BlogSideBar />
         
        </div>
      </div>
    </section>
  
        </>

    

     );

    };

export default Blog;