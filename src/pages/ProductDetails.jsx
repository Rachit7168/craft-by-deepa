import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

// Mock data (since we don't have a backend yet)
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Sunflower Bouquet",
    price: 45,
    category: "Sunflowers",
    image: "/images/sunflower_bouquet.png",
    description: "Brighten up any room with our signature handmade sunflower bouquet. Each petal is carefully crafted from premium yarn to ensure it retains its vibrant color and shape forever. Perfect for birthdays, graduation, or just because.",
    features: ["Handcrafted with premium yarn", "Hypoallergenic", "Includes 5 large sunflowers and filler leaves"]
  },
  {
    id: 2,
    name: "Festive Rose Gift Set",
    price: 65,
    category: "Gift Sets",
    image: "/images/rose_gift_set.png",
    description: "A sophisticated arrangement of deep red handmade roses, beautifully presented in a boutique gift box. This set is perfect for anniversaries, Valentine's day, or showing someone truly special how much you care.",
    features: ["6 intricately woven yarn roses", "Premium boutique gift box included", "Delicate filler flowers (pipe cleaners)"]
  },
  {
    id: 3,
    name: "Mini Floral Delight",
    price: 25,
    category: "Table Arrangements",
    image: "/images/mini_floral.png",
    description: "A cute, space-saving floral arrangement perfect for desks, nightstands, or small shelves. Made primarily with high-quality pipe cleaners, these pastel beauties add a soft touch of color to your day.",
    features: ["Pastel color palette", "Includes minimal ceramic vase", "Compact size (approx 8 inches tall)"]
  },
  {
    id: 4,
    name: "Sunset Harmony Bouquet",
    price: 55,
    category: "Custom Mix",
    image: "/images/hero_bouquet.png",
    description: "A breathtaking mix of warm tones, combining the bright joy of sunflowers with the deep passion of red florals. This large arrangement is designed to make a statement.",
    features: ["Large statement bouquet", "Mix of yarn and craft materials", "Warm 'sunset' color palette"]
  }
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="product-details-page section-padding text-center">
        <h2>Product not found</h2>
        <Link to="/collection" className="btn-primary" style={{marginTop: '20px', display: 'inline-block'}}>Return to Catalog</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-details-page animate-fade-in section-padding">
      <div className="container">
        <Link to="/collection" className="back-link">
          <ArrowLeft size={16} /> Back to Collection
        </Link>
        
        <div className="product-details-grid">
          <div className="product-details-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-details-info">
            <span className="product-category">{product.category}</span>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">${product.price.toFixed(2)}</p>
            
            <div className="product-description">
              <p>{product.description}</p>
              <ul>
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
            
            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              
              <button className="btn-primary add-to-cart" onClick={handleAddToCart}>
                {added ? (
                  <>
                    <Check size={18} style={{ marginRight: '8px' }} /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} style={{ marginRight: '8px' }} /> Add to Cart
                  </>
                )}
              </button>
            </div>
            
            <div className="product-shipping">
              <p><strong>Handcrafted to order:</strong> Please allow 3-5 days for creation before shipping.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
