import { Star, Quote } from 'lucide-react';
import Button from '../components/Button';

interface TestimonialsProps {
  onNavigate: (page: string) => void;
}

export default function Testimonials({ onNavigate }: TestimonialsProps) {
  const testimonials = [
    {
      name: 'Michael R.',
      location: 'Scottsdale',
      quote: 'Boo Investors helped stabilize my rental income within months. Highly professional team.',
      rating: 5,
    },
    {
      name: 'Sarah L.',
      location: 'Phoenix',
      quote: 'I no longer worry about tenants or maintenance. Everything is handled smoothly.',
      rating: 5,
    },
    {
      name: 'Daniel K.',
      location: 'Tempe',
      quote: 'Great communication and clear reporting. Perfect for out-of-state investors.',
      rating: 5,
    },
    {
      name: 'Emily T.',
      location: 'Chandler',
      quote: 'They understand the Arizona rental market better than anyone I\'ve worked with.',
      rating: 5,
    },
    {
      name: 'Jason M.',
      location: 'Mesa',
      quote: 'My rental property finally runs like a business instead of a headache.',
      rating: 5,
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Client <span className="text-[#DDA01D]">Testimonials</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Hear from property owners and investors who trust Boo Investors with their rental properties across Arizona.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Real feedback from real investors who have experienced the Boo Investors difference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#FFEDCB] rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 relative"
              >
                <Quote size={48} className="text-[#DDA01D] opacity-20 absolute top-4 right-4" />
                <div className="relative z-10">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="text-[#DDA01D] fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-[#071321] mb-6 leading-relaxed text-lg italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="pt-4 border-t border-[#897456]/30">
                    <p className="font-bold text-[#071321] text-lg">{testimonial.name}</p>
                    <p className="text-[#897456]">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#071321] rounded-2xl p-12 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">Join Our Growing Community of Successful Investors</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Property owners across Arizona trust Boo Investors to maximize their rental income and minimize their workload.
            </p>
            <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
              Become Our Next Success Story
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
                Why Investors Choose Boo Investors
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-2 mr-4 mt-1">
                    <Star size={20} className="text-[#071321] fill-current" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Professional Service</h3>
                    <p className="text-[#897456]">
                      High-touch, responsive management that treats your property like our own.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-2 mr-4 mt-1">
                    <Star size={20} className="text-[#071321] fill-current" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Transparent Communication</h3>
                    <p className="text-[#897456]">
                      Regular updates, detailed reports, and direct access to our team.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-2 mr-4 mt-1">
                    <Star size={20} className="text-[#071321] fill-current" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Proven Results</h3>
                    <p className="text-[#897456]">
                      Consistent rental income and maximized property performance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-12 shadow-xl">
              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-[#DDA01D] mb-4">5.0</div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={28}
                      className="text-[#DDA01D] fill-current"
                    />
                  ))}
                </div>
                <p className="text-[#071321] font-semibold text-lg">
                  Based on client reviews
                </p>
              </div>
              <div className="space-y-4 pt-8 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-[#071321] font-semibold">Service Quality</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-[#DDA01D] fill-current" />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#071321] font-semibold">Communication</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-[#DDA01D] fill-current" />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#071321] font-semibold">Value</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-[#DDA01D] fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join successful property owners across Arizona who trust us with their investments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
              Schedule a Consultation
            </Button>
            <Button onClick={() => onNavigate('services')} variant="outline" size="lg">
              Explore Our Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
