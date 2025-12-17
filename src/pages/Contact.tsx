import { MapPin, Mail, Phone, Send } from 'lucide-react';
import Button from '../components/Button';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Get in <span className="text-[#DDA01D]">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Ready to maximize your rental property returns? Let's discuss how Boo Investors can help you achieve your investment goals.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
                Contact Information
              </h2>
              <p className="text-lg text-[#897456] mb-10 leading-relaxed">
                We're here to answer your questions and help you get started with professional property management in Arizona.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-lg p-4 mr-6">
                    <MapPin size={28} className="text-[#071321]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Office Address</h3>
                    <p className="text-[#897456] text-lg">
                      808 N 78th St<br />
                      Scottsdale, AZ 85257
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-lg p-4 mr-6">
                    <Mail size={28} className="text-[#071321]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Email</h3>
                    <a
                      href="mailto:Aria@booinvestors.com"
                      className="text-[#DDA01D] text-lg hover:underline"
                    >
                      Aria@booinvestors.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-lg p-4 mr-6">
                    <Phone size={28} className="text-[#071321]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071321] mb-2">Service Areas</h3>
                    <p className="text-[#897456] text-lg">
                      Phoenix, Scottsdale, Tempe, Chandler,<br />
                      Mesa & Greater Arizona Metro Areas
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-[#FFEDCB] rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-[#071321] mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2 text-[#897456]">
                  <div className="flex justify-between">
                    <span className="font-semibold">Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Sunday:</span>
                    <span>Closed</span>
                  </div>
                  <p className="text-sm mt-4 pt-4 border-t border-[#897456]/30">
                    Emergency maintenance support available 24/7 for managed properties
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-[#FFEDCB] rounded-2xl p-8 lg:p-12 shadow-xl">
                <h3 className="text-3xl font-bold text-[#071321] mb-6">
                  Send Us a Message
                </h3>
                <form className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-[#071321] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#897456]/30 focus:border-[#DDA01D] focus:outline-none transition-colors duration-300"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#071321] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#897456]/30 focus:border-[#DDA01D] focus:outline-none transition-colors duration-300"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#071321] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#897456]/30 focus:border-[#DDA01D] focus:outline-none transition-colors duration-300"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="property"
                      className="block text-sm font-semibold text-[#071321] mb-2"
                    >
                      Number of Properties
                    </label>
                    <select
                      id="property"
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#897456]/30 focus:border-[#DDA01D] focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select...</option>
                      <option value="1">1 Property</option>
                      <option value="2-5">2-5 Properties</option>
                      <option value="6-10">6-10 Properties</option>
                      <option value="11+">11+ Properties</option>
                      <option value="looking">Looking to Purchase</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[#071321] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#897456]/30 focus:border-[#DDA01D] focus:outline-none transition-colors duration-300"
                      placeholder="Tell us about your property management needs..."
                    ></textarea>
                  </div>

                  <Button variant="primary" size="lg" className="w-full">
                    Send Message <Send size={20} className="inline ml-2" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Why Reach Out to Boo Investors?
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Here's what you can expect when you contact us
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-5xl font-bold text-[#DDA01D] mb-4">24h</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">Quick Response</h3>
              <p className="text-[#897456]">
                We respond to all inquiries within 24 hours, usually much sooner.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-5xl font-bold text-[#DDA01D] mb-4">Free</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">No-Obligation Consultation</h3>
              <p className="text-[#897456]">
                Get expert advice with no pressure or commitment required.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-5xl font-bold text-[#DDA01D] mb-4">100%</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">Personalized Approach</h3>
              <p className="text-[#897456]">
                Every property and investor is unique. We tailor solutions to your goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Start Managing Smarter?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Partner with Arizona's trusted property management experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('services')} variant="outline" size="lg">
              Explore Our Services
            </Button>
            <Button onClick={() => onNavigate('testimonials')} variant="outline" size="lg">
              Read Success Stories
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
