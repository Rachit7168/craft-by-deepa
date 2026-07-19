import { useState } from 'react';
import './CustomOrder.css';

export default function CustomOrder() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    flowerType: 'sunflower',
    colorPalette: '',
    message: '',
    phone: '',
    budget: ''
  });
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          type: 'Custom Order',
          details: {
            phone: formData.phone,
            budget: formData.budget,
            message: formData.message
          }
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', phone: '', budget: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      setFormStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  return (
    <div className="custom-order-page animate-fade-in section-padding">
      <div className="container custom-order-container">
        <div className="custom-order-info">
          <h1>Custom Gifting & Arrangements</h1>
          <p>
            Looking for something uniquely yours? Fill out the form to request a custom everlasting 
            bouquet or gift set. Whether it's a specific flower combination or a unique color palette, 
            we will handcraft it with love.
          </p>
          <img src="/images/rose_gift_set.png" alt="Custom Order Example" className="custom-order-img" />
        </div>
        
        <div className="custom-order-form-wrapper">
          <form className="custom-order-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" required onChange={handleChange} />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" required onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="flowerType">Preferred Flowers</label>
              <select id="flowerType" name="flowerType" onChange={handleChange}>
                <option value="sunflower">Sunflowers</option>
                <option value="rose">Roses</option>
                <option value="lily">Lilies</option>
                <option value="mixed">Mixed Arrangement</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="colorPalette">Color Palette Inspiration</label>
              <input type="text" id="colorPalette" name="colorPalette" placeholder="e.g. Soft Pastels, Vibrant Reds, Warm Earth Tones" onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="message">Personalized Message Card (Optional)</label>
              <textarea id="message" name="message" rows="4" placeholder="Write your heartfelt message here..." onChange={handleChange}></textarea>
            </div>

            <button type="submit" className="btn-primary form-submit">Request Quote</button>
          </form>
        </div>
      </div>
    </div>
  );
}
