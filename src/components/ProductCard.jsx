import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ id, name, price, image, category }) {
  return (
    <div className="product-card">
      <Link to={`/product/${id}`} className="product-image image-zoom-container">
        <img src={image} alt={name} loading="lazy" />
        <div className="product-overlay">
          <span>View Details</span>
        </div>
      </Link>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">
          <Link to={`/product/${id}`}>{name}</Link>
        </h3>
        <p className="product-price">${price}</p>
      </div>
    </div>
  );
}
