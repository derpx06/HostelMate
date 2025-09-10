import Image from 'next/image';

// REMEMBER: These paths start from /public/. So '/images/1.jpeg' points to 'public/images/1.jpeg'
const galleryImages = [
  { src: '/images/hostel.png', alt: 'Hostel Room' },
  { src: '/images/2.jpeg', alt: 'Common Area' },
  { src: '/images/3.jpeg', alt: 'Building Exterior' },
  { src: '/images/4.jpeg', alt: 'Study Desk' },
  { src: '/images/5.jpeg', alt: 'Clean Bedroom' },
  { src: '/images/6.jpeg', alt: 'Lounge Area' },
  { src: '/images/7.jpeg', alt: 'Bunk Beds' },
  { src: '/images/8.jpeg', alt: 'Modern Room' },
  { src: '/images/9.jpeg', alt: 'Gallery Image 9' },
  { src: '/images/10.jpeg', alt: 'Gallery Image 10' },
  { src: '/images/12.jpeg', alt: 'Gallery Image 12' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Glimpses of Our Hostel</h2>
        <p className="section-subtitle">A picture is worth a thousand words.</p>
        <div className="images mt-12">
          {galleryImages.map((img, index) => (
            <Image
              key={index}
              src={img.src}
              alt={img.alt}
              width={400} // Add placeholder width
              height={250} // Add placeholder height
              className="gallery-image" // We created this class in globals.css
            />
          ))}
        </div>
      </div>
    </section>
  );
}