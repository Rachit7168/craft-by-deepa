import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src="/images/hero_bouquet.png" alt="Vibrant handmade everlasting floral bouquet" />
      </div>
      <div className="hero-content animate-fade-in">
        <h1>Everlasting Bouquets, <br /> Handcrafted with Love.</h1>
        <p className="delay-100">Premium yarn and craft arrangements that never wither. A timeless gift for those who matter most.</p>
        <div className="hero-actions delay-200">
          <Link to="/collection" className="btn-primary">Explore the Collection</Link>
          <Link to="/custom-order" className="btn-secondary">Order Custom</Link>
        </div>
      </div>
    </section>
  );
}
