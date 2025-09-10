// 1. Import our new TestimonialCard component
import TestimonialCard from './TestimonialCard';

const testimonialsData = [
  {
    quote: "Living at Ramkrushna Hostel has been a great experience. It's safe, clean, and the management is very supportive. Highly recommended!",
    name: "Akash Sharma",
    title: "Engineering Student"
  },
  {
    quote: "The best part is the location. It's so close to my college. The food is also much better than other hostels I've seen.",
    name: "Rohan Patil",
    title: "Medical Student"
  },
  {
    quote: "A perfect blend of discipline and friendly atmosphere. The Wi-Fi and security make it an ideal place for students.",
    name: "Vikram Singh",
    title: "Former Resident"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title">What Our Residents Say</h2>
        <p className="section-subtitle">We are proud of the community we've built.</p>
        
        {/* 2. Updated responsive grid: 
            - 1 column on small screens
            - 2 columns on medium screens
            - 3 columns on large screens
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {testimonialsData.map((testimonial, index) => (
            // 3. Use the new TestimonialCard component
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}