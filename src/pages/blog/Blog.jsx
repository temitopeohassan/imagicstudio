import React from 'react'
import { useLocation } from "react-router";
import Posts from "../../components/posts/Posts";
import Sidebar from "../../components/sidebar/Sidebar";
import "./blog.css";

function Blog() {
    const location = useLocation();
    console.log(location);
    return (
      <>
        <section className="sub-banner">
    <div className="container">
      <div className="position-center-center">
        <h2>Blog</h2>
      

      </div>
    </div>
  </section>
        <div className="blog">
          <Posts />
          <Sidebar />
        </div>
      </>
    );
  }
export default Blog