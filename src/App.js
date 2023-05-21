import React from 'react';

import Home  from './pages/index';
import About  from './pages/about';
import Services  from './pages/services';
import Blog  from './pages/blog/Blog';
import Quote  from './pages/quote';
import Contact  from './pages/contact';
import Twitter  from './pages/twitter';
import Facebook  from './pages/facebook';
import Instagram  from './pages/instagram';
import Privacy  from './pages/privacy';
import Terms  from './pages/terms';
import Single from "./pages/single/Single";
import Header from "./components/Header";
import ScrollToTop from './components/ScrollToTop';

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
          <Route path="/blog" element={<Blog />}/>
          <Route path="/quote" element={<Quote />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/twitter" element={<Twitter />}/>
          <Route path="/facebook" element={<Facebook />}/>
          <Route path="/instagram" element={<Instagram />}/>
          
<Route path="/post/:id" element={<Single />}/>
          <Route path="/privacy" element={<Privacy />}/>
          <Route path="/terms" element={<Terms />}/>



        </Routes>

        <Footer />
      </Router>
    </div>
   </>
  );
}

export default App;
