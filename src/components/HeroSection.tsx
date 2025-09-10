import Link from 'next/link';

export default function HeroSection() {
  return (
    // We apply the background image directly here
    // IMPORTANT: Make sure you have /public/images/11.jpeg
    <section 
      id="home" 
      className="hero-section" 
      style={{ backgroundImage: "url('/images/11.jpeg')" }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content text-center text-white p-4">
        <h2 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up">
          A Safe & Comfortable Stay
        </h2>
        <p 
          className="text-lg md:text-xl mb-8 animate-fade-in-up" 
          style={{ animationDelay: '0.3s' }}
        >
          We provide a secure, clean, and friendly environment for students. Your home away from home.
        </p>
        <Link 
          href="#contact" 
          className="availability-btn animate-fade-in-up" 
          style={{ animationDelay: '0.6s' }}
        >
          Check Room Availability
        </Link>
      </div>
    </section>
  );
}