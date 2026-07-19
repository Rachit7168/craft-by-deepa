import InstagramIcon from './InstagramIcon';
import './InstagramGrid.css';

export default function InstagramGrid() {
  const images = [
    '/images/sunflower_bouquet.png',
    '/images/hero_bouquet.png',
    '/images/rose_gift_set.png',
    '/images/mini_floral.png'
  ];

  return (
    <section className="instagram-section section-padding">
      <div className="container">
        <div className="instagram-header">
          <h2>Follow the Journey</h2>
          <a href="#" className="instagram-link">
            <InstagramIcon size={20} />
            @creativeconfection
          </a>
        </div>
        <div className="instagram-grid">
          {images.map((src, index) => (
            <div key={index} className="instagram-item image-zoom-container">
              <img src={src} alt="Instagram post" loading="lazy" />
              <div className="instagram-overlay">
                <InstagramIcon size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
