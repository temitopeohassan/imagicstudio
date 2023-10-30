
import React, { useEffect } from "react";

const Blog = () => {
  useEffect(() => {
    window.location.href = "https://imagicstudioco.medium.com";
  }, []);

  return <div>Redirecting...</div>;
};

export default Blog;
