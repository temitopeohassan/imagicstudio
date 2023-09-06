import React from 'react';

import Home  from './pages/index';
import About  from './pages/about';
import Services  from './pages/services';
import Quote  from './pages/quote';
import Contact  from './pages/contact';
import Twitter  from './pages/twitter';
import Facebook  from './pages/facebook';
import Instagram  from './pages/instagram';
import Privacy  from './pages/privacy';
import Terms  from './pages/terms';
import Header from "./components/Header";
import ScrollToTop from './components/ScrollToTop';
import BlogHome from './pages/bloghome';
import Blog from './pages/Blog/index';
import Footer from "./components/Footer";


import { BrowserRouter as Router, Route, Routes } from "react-router-dom";





function App() {

return (
   <>
    <div>
      <Router>
     <ScrollToTop />
      
        <Header />
        <Routes>
          <Route exact path="/" element={<Home />}/>
          <Route path="/about" element={<About />}/>
          <Route path="/services" element={<Services />}/>
          <Route path="/quote" element={<Quote />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/twitter" element={<Twitter />}/>
          <Route path="/facebook" element={<Facebook />}/>
          <Route path="/instagram" element={<Instagram />}/>
          <Route path="/privacy" element={<Privacy />}/>
          <Route path="/terms" element={<Terms />}/>
          <Route path = "/blog" element = {<BlogHome />} />
          <Route path='/blog/:id' element={Blog} />



        </Routes>

        <Footer />
      </Router>
    </div>
   </>
  );
}

export default App;
