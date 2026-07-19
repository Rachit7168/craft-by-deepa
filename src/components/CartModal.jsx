import { useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartModal.css';

export default function CartModal({ isOpen, onClose }) {
  const { cartItems, removeFromCart, cartCount, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  const handleCheckout = async (e) => {
    e.preventDefault();
    setStatus('Submitting...');
    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          type: 'Cart Checkout',
          details: {
            items: cartItems,
            total,
            phone: formData.phone,
            message: formData.message
          }
        })
      });

      if (response.ok) {
        setStatus('Success');
        setTimeout(() => {
          clearCart();
          onClose();
          setIsCheckingOut(false);
          setStatus('');
        }, 2000);
      } else {
        setStatus('Error submitting order.');
      }
    } catch (err) {
      setStatus('Error connecting to server.');
    }
  };

  return (
    <div className="cart-modal-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={e => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart ({cartCount})</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={48} color="#ccc" />
            <p>Your cart is empty.</p>
            <button className="btn-primary" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : !isCheckingOut ? (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p>Qty: {item.quantity}</p>
                    <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="btn-primary full-width" onClick={() => setIsCheckingOut(true)}>
                Checkout
              </button>
            </div>
          </div>
        ) : (
          <div className="checkout-form">
            <h3>Complete Your Order</h3>
            <p>Submit your details and we will email you to arrange payment and delivery.</p>
            <form onSubmit={handleCheckout}>
              <div className="form-group">
                <label>Name</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input required type="tel" value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Optional Message</label>
                <textarea rows="3" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
              </div>
              <button type="submit" className="btn-primary full-width">
                {status === 'Submitting...' ? 'Processing...' : 'Submit Order'}
              </button>
              {status === 'Success' && <p className="success-msg">Order submitted! We will contact you soon.</p>}
              {status.startsWith('Error') && <p className="error-msg">{status}</p>}
            </form>
            <button className="back-btn" onClick={() => setIsCheckingOut(false)}>Back to Cart</button>
          </div>
        )}
      </div>
    </div>
  );
}
