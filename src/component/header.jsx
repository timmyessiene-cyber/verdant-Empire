// import '../App.css';
import headerLogo from '../assets/header_logo.svg';
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
      <header>
        <Link to="/" className="home_redirect">
          <img src={headerLogo} alt="logo1" />
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
    </>
  )
};

export default Header;
