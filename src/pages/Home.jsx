import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import InstagramSection from '../components/InstagramSection';
import FeaturesSection from '../components/FeaturesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Home.css';

export default function Home() {
  useScrollReveal();

  const featuredProducts = [
    {
      id: 1,
      name: "Classic Sunflower Bouquet",
      price: 45,
      category: "Sunflowers",
      image: "/images/sunflower_bouquet.png"
    },
    {
      id: 2,
      name: "Festive Rose Gift Set",
      price: 65,
      category: "Gift Sets",
      image: "/images/rose_gift_set.png"
    },
    {
      id: 3,
      name: "Mini Floral Delight",
      price: 25,
      category: "Table Arrangements",
      image: "/images/mini_floral.png"
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      <Hero />
      
      <section className="featured-section section-padding reveal">
        <div className="container">
          <div className="section-header">
            <h2>Featured Creations</h2>
            <Link to="/collection" className="view-all">View All</Link>
          </div>
          
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      <div className="reveal">
        <FeaturesSection />
      </div>
      
      {/* Testimonials */}
      <div className="reveal">
        <TestimonialsSection />
      </div>

      {/* Instagram Feed */}
      <div className="reveal">
        <InstagramSection />
      </div>
    </div>
  );
}
