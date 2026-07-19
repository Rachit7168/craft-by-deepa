import { Star } from 'lucide-react';
import './TestimonialsSection.css';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Anniversary Gift",
      text: "I bought the Festive Rose Gift Set for my parents' anniversary. It is absolutely stunning and they were amazed by the craftsmanship. Best part? It's sitting on their mantelpiece looking as perfect as day one."
    },
    {
      name: "Emily R.",
      role: "Custom Order",
      text: "Deepa made a custom pastel arrangement for my office desk. It brings so much warmth to the space. The attention to detail on the little pipe-cleaner leaves is insane!"
    }
  ];

  return (
    <section className="testimonials-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2>Client Love</h2>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="var(--color-gold)" color="var(--color-gold)" />)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <h4>{t.name}</h4>
                <span>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
