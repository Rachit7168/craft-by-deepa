import './About.css';

export default function About() {
  return (
    <div className="about-page animate-fade-in section-padding">
      <div className="container about-container">
        <div className="about-image">
          <img src="/images/sunflower_bouquet.png" alt="Deepa crafting a bouquet" />
        </div>
        <div className="about-content">
          <h1>The Art of Everlasting Joy</h1>
          <p className="about-subtitle">Hi, I'm Deepa.</p>
          <div className="about-text">
            <p>
              Creative Confection began from a simple desire: to give gifts that hold their beauty forever. 
              Flowers are nature's most beautiful expression, but their fleeting nature always left me wanting to preserve them.
            </p>
            <p>
              Every petal, leaf, and stem you see here is meticulously handcrafted using premium yarn, pipe cleaners, and specialized craft materials. 
              I pour hours into shaping each element, ensuring the final arrangement feels alive, warm, and distinctly unique.
            </p>
            <p>
              Whether it's a bright sunflower to cheer someone up or an elegant rose set for an anniversary, 
              my goal is to create a permanent reminder of love and thoughtfulness. Thank you for supporting my craft and sharing these everlasting creations with your loved ones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
