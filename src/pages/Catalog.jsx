import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Catalog.css';

export default function Catalog() {
  const [activeFilter, setActiveFilter] = useState('All');

  const products = [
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
    },
    {
      id: 4,
      name: "Sunset Harmony Bouquet",
      price: 55,
      category: "Custom Mix",
      image: "/images/hero_bouquet.png"
    }
  ];

  const filters = ['All', 'Sunflowers', 'Gift Sets', 'Table Arrangements', 'Custom Mix'];

  const filteredProducts = activeFilter === 'All' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="catalog-page animate-fade-in section-padding">
      <div className="container">
        <div className="page-header">
          <h1>The Collection</h1>
          <p>Explore our meticulously handcrafted everlasting floral arrangements.</p>
        </div>
        
        <div className="catalog-filters">
          {filters.map(filter => (
            <button 
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="catalog-grid">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
