import { Mail, MapPin } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col brand-col">
          <h3 className="footer-logo">Creative Confection <br/> <span>by Deepa</span></h3>
          <p className="footer-desc">
            Handcrafted everlasting floral bouquets and custom gifts, made with love and precision. 
            Perfect for occasions that deserve a memory that never withers.
          </p>
        </div>
        
        <div className="footer-col">
          <h4>Explore</h4>
          <nav className="footer-nav">
            <Link to="/">Home</Link>
            <Link to="/collection">The Collection</Link>
            <Link to="/custom-order">Custom Orders</Link>
            <Link to="/about">About Deepa</Link>
          </nav>
        </div>

        <div className="footer-col">
          <h4>Contact & Care</h4>
          <ul className="footer-contact">
            <li>
              <Mail size={16} />
              <a href="mailto:hello@creativeconfection.com">hello@creativeconfection.com</a>
            </li>
            <li>
              <MapPin size={16} />
              <span>Boutique Craft Studio</span>
            </li>
            <li className="social-links">
              <a href="#" aria-label="Instagram"><InstagramIcon size={20} /></a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Creative Confection by Deepa. All rights reserved.</p>
      </div>
    </footer>
  );
}
