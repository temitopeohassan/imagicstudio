import Container from 'react-bootstrap/Container';
import  '../../assets/css/responsive.css';
import  '../../assets/css/main.css';
import  '../../assets/css/style.css';
import Logo from '../../assets/images/logo.png';
import { Link } from 'react-router-dom';


const Header = () => {


  return (
    <>

  <header className="header coporate-header">
    <div className="sticky">
      <Container>
        <div className="logo"> <Link to="/"><img src={Logo} alt="" /></Link> </div>
        
  
        <nav>
          <ul id="ownmenu" className="ownmenu">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/about"> ABOUT </Link></li>
            <li><Link to="/services"> SERVICES </Link></li>
            <li><Link to="/quote"> QUOTE</Link></li>
            <li><Link to="/blog"> BLOG </Link></li>
            <li><Link to="/contact"> CONTACT</Link></li>
            
            
          </ul>
        </nav>
      </Container>
    </div>
  </header>
  
   
    </>
  )
}

export default Header
