
import React, { useEffect } from "react";

const Twitter = () => {
  useEffect(() => {
    window.location.href = "https://twitter.com/imagicstudioco";
  }, []);

  return <div>Redirecting...</div>;
};

export default Twitter;
