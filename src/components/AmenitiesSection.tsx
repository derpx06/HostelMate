const amenitiesData = [
  {
    icon: 'fas fa-wifi',
    title: 'High-Speed Wi-Fi',
    description: 'Stay connected with unlimited high-speed internet, perfect for studies and streaming.',
  },
  {
    icon: 'fas fa-shield-halved',
    title: '24/7 Security',
    description: 'Your safety is our priority with round-the-clock security personnel and CCTV surveillance.',
  },
  {
    icon: 'fas fa-broom',
    title: 'Daily Housekeeping',
    description: 'Enjoy a clean and hygienic living space with our dedicated daily housekeeping services.',
  },
  {
    icon: 'fas fa-utensils',
    title: 'Hygienic Mess',
    description: 'Healthy and delicious meals served daily in our clean and well-maintained dining hall.',
  },
];

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Our World-Class Amenities</h2>
        <p className="section-subtitle">
          Everything you need for a productive and comfortable stay.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {amenitiesData.map((amenity, index) => (
            <div 
              key={index} 
              className="amenity-card" 
              style={{ animation: `fadeIn 1s ease-out ${index * 0.2}s both` }}
            >
              <i className={`${amenity.icon} amenity-icon`}></i>
              <h3 className="amenity-title">{amenity.title}</h3>
              <p>{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}