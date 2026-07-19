import './InstagramSection.css';
import igData from '../instagram_data.json';

export default function InstagramSection() {
  return (
    <section className="instagram-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2>Follow Our Journey</h2>
          <p>Catch up with our latest creations on Instagram</p>
          <a href="https://www.instagram.com/creative_confection_by_deepa" target="_blank" rel="noopener noreferrer" className="ig-handle">
            @creative_confection_by_deepa
          </a>
        </div>
        
        <div className="ig-grid">
          {igData.map((post) => (
            <a key={post.id} href={post.link} target="_blank" rel="noopener noreferrer" className="ig-post">
              <img src={post.image} alt="Instagram Post" loading="lazy" />
              <div className="ig-overlay">
                <span>View on Instagram</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
