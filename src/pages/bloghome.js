import React, { useState } from 'react';
import EmptyList from '../components/common/EmptyList';
import BlogList from '../components/Home/BlogList';
import { blogList } from '../config/data';

const BlogHome = () => {
  const [blogs] = useState(blogList);
  
  return (
    <div>
     <section className="sub-banner">
            <div className="container">
              <div className="position-center-center">
                <h2>Our Blog</h2>
                
              </div>
            </div>
          </section>
      <div id="content">
      <div className="container padding-top-100 padding-bottom-100"> 
      {!blogs.length ? <EmptyList /> : <BlogList blogs={blogs} />}
      </div>
     </div>
    </div>
  );
};

export default BlogHome;
