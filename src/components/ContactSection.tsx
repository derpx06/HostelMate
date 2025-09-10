export default function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-100">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">We are here to answer your questions. Visit us or give us a call.</p>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Make sure to close iframe tag and convert styles */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.136277983058!2d73.8398143153444!3d18.52296008740707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf069055819b%3A0x3b44c6ec3303666d!2sFergusson%20College!5e0!3m2!1sen!2sin!4v1678886475084!5m2!1sen!2sin" 
              width="100%" 
              height="400" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade" 
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <i className="fas fa-map-marker-alt text-2xl text-blue-600 mt-1"></i>
              <div>
                <h3 className="font-bold text-xl">Address</h3>
                <p className="text-slate-600">123, Vidya Nagar, Near Ferguson College, Pune, Maharashtra 411004</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <i className="fas fa-phone text-2xl text-blue-600 mt-1"></i>
              <div>
                <h3 className="font-bold text-xl">Phone</h3>
                <p className="text-slate-600">+91 98765 43210, +91 91234 56789</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <i className="fas fa-envelope text-2xl text-blue-600 mt-1"></i>
              <div>
                <h3 className="font-bold text-xl">Email</h3>
                <p className="text-slate-600">contact@ramkrushnahostel.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}