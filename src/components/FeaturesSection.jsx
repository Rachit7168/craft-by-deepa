import { Heart, Droplets, Sun, Sparkles } from 'lucide-react';
import './FeaturesSection.css';

export default function FeaturesSection() {
  const features = [
    {
      icon: <Heart size={32} />,
      title: "Handcrafted with Love",
      desc: "Every petal is individually shaped and woven to perfection, ensuring a unique masterpiece every time."
    },
    {
      icon: <Sun size={32} />,
      title: "Everlasting Beauty",
      desc: "Our arrangements never wilt, fade, or die. They remain as beautiful as the day you received them."
    },
    {
      icon: <Droplets size={32} />,
      title: "Hypoallergenic",
      desc: "Perfect for hospitals and those with allergies. Zero pollen, zero mess, just pure aesthetic joy."
    },
    {
      icon: <Sparkles size={32} />,
      title: "Fully Customizable",
      desc: "Choose your flowers, colors, and arrangement style. We build your vision from scratch."
    }
  ];

  return (
    <section className="features-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2>Why Choose Everlasting?</h2>
          <p className="subtitle">The perfect alternative to traditional floristry.</p>
        </div>
        
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
