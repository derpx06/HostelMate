import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky-header">
      <nav className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Ramkrushna Boys Hostel
        </h1>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="#home" className="nav-link">Home</Link>
          <Link href="#amenities" className="nav-link">Amenities</Link>
          <Link href="#gallery" className="nav-link">Gallery</Link>
          <Link href="#contact" className="contact-btn">Contact Us</Link>
        </div>
        <div className="md:hidden">
          <button className="text-white text-2xl">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>
    </header>
  );
}