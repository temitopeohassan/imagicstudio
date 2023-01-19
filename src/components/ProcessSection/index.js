import Banner1 from '../../assets/images/work-folow-img.jpg';
import Banner2 from '../../assets/images/flow-icon-1.png';
import Banner3 from '../../assets/images/flow-icon-3.png';
import Banner4 from '../../assets/images/flow-icon-4.png';
import Banner5 from '../../assets/images/flow-icon-2.png';


function ProcessSection() {
  return (
   <>

    <section class="flow-work padding-top-80 padding-bottom-80">
      <div class="container"> 
        

        <div class="heading-block text-center margin-bottom-80">
          <h2>Our Work Flow </h2>
          <span class="intro-style">Do you want to improve the online visibility of your brand and 
          drive more relevant traffic to your website? </span> </div>
        <div class="text-center"> <img src={Banner1}  alt=" " /> </div>
        <ul class="row padding-left-50 padding-right-50">
          <li class="col-sm-3">
            <div class="icon"> <img src={Banner2} alt=""  /> </div>
            <h6>Planing</h6>
            <p>Duis posuere blandit orci sed 
              fringilla nisl blandit.</p>
          </li>
          <li class="col-sm-3">
            <div class="icon"> <img src={Banner3} alt=""  /> </div>
            <h6>Designing</h6>
            <p>Duis posuere blandit orci sed 
              fringilla nisl blandit.</p>
          </li>
          <li class="col-sm-3">
            <div class="icon"> <img src={Banner4} alt=""  /> </div>
            <h6>Developing</h6>
            <p>Duis posuere blandit orci sed 
              fringilla nisl blandit.</p>
          </li>
          <li class="col-sm-3">
            <div class="icon"> <img src={Banner5} alt=""  /> </div>
            <h6>Launch</h6>
            <p>Duis posuere blandit orci sed 
              fringilla nisl blandit.</p>
          </li>
        </ul>
      </div>
    </section>
    
   </>

  );
}

export default ProcessSection;