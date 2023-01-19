import Carousel from 'react-bootstrap/Carousel';
import Banner1 from '../../assets/img/banner1.jpg';
import Banner2 from '../../assets/img/banner2.jpg';
import Banner3 from '../../assets/img/banner3.jpg';

function HeroSection() {
  return (
    <Carousel fade>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Banner1}
          alt="Unique Solutions"
        />
        <Carousel.Caption>
          <h3>Unique Solutions</h3>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Banner2}
          alt="Second slide"
        />

        <Carousel.Caption>
          <h3>Experienced Team</h3>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={Banner3}
          alt="Turnkey Packages"
        />

        <Carousel.Caption>
          <h3>Turnkey Packages</h3>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default HeroSection;