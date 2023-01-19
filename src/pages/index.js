import HeroSection from "../components/HeroSection";
import WelcomeSection from "../components/WelcomeSection";
import CallToAction from "../components/CallToAction";
import ProcessSection from "../components/ProcessSection";
import React  from 'react';



const Home = () => {

    return (

        <>
        <div id="content">
        < HeroSection />
        < WelcomeSection />
        < CallToAction />
        < ProcessSection />
        

        </div>
        </>

    

     );

    };

export default Home;