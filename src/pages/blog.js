
import React, { useEffect } from "react";

const Blog = () => {
  useEffect(() => {
    window.location.href = "https://medium.com";
  }, []);

  return <div>Redirecting...</div>;
};

export default Blog;
