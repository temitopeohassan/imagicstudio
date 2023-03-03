import workFolowImg from '../../assets/images/work-folow-img.jpg';
import flowIcon1 from '../../assets/images/flow-icon-1.png';
import flowIcon2 from '../../assets/images/flow-icon-3.png';
import flowIcon3 from '../../assets/images/flow-icon-4.png';
import flowIcon4 from '../../assets/images/flow-icon-2.png';


function ProcessSection() {
  return (
   <>

    <section className="flow-work padding-top-80 padding-bottom-80">
      <div className="container"> 
        

        <div className="heading-block text-center margin-bottom-80">
          <h2>Our Process </h2>
          <span className="intro-style">We have adopted an easy to follow work flow  </span> </div>
        <div className="text-center"> <img src={workFolowImg} alt=" " /> </div>
        <ul className="row padding-left-50 padding-right-50">
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon1} alt="" /> </div>
            <h6>Discovery</h6>
            <p>The initial thing to consider in the process is learning what the problem is, adequately defining the problem is a crucial first step </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon2} alt="" /> </div>
            <h6>Design</h6>
           <p>With this knowledge, we brainstorm ideas in search of what would be appropriate for the  specific situation  we are facing </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon3} alt="" /> </div>
            <h6>Develop</h6>
            <p>Which ever idea is selected and approved by the client is built and tested to ensure everything is working as it should   </p>
          </li>
          <li className="col-sm-3">
            <div className="icon"> <img src={flowIcon4} alt="" /> </div>
            <h6>Deploy</h6>
            <p>After adequate testing we launch the solution </p>
          </li>
        </ul>
      </div>
    </section>
    
    
   </>

  );
}

export default ProcessSection;