import { MapPin, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'How It Works', id: 'how-it-works' },
  ];

  const resources = [
    { name: 'Why Choose Us', id: 'why-choose-us' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'FAQs', id: 'faqs' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <footer className="bg-[#071321] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <img
                src="/61054e6f-b182-4262-9e1b-e0d53ab7ed34.jpeg"
                alt="Boo Investors"
                className="h-12 w-12"
              />
              <div className="ml-3">
                <h3 className="text-lg font-bold">Boo Investors</h3>
                <p className="text-xs text-[#DDA01D]">LLC</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Professional real estate investment and rental property management across Arizona.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#DDA01D]">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-300 hover:text-[#DDA01D] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#DDA01D]">Resources</h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-300 hover:text-[#DDA01D] transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#DDA01D]">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={18} className="text-[#DDA01D] mt-1 flex-shrink-0" />
                <p className="ml-3 text-gray-300 text-sm">
                  808 N 78th St<br />
                  Scottsdale, AZ 85257
                </p>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="text-[#DDA01D] flex-shrink-0" />
                <a
                  href="mailto:Aria@booinvestors.com"
                  className="ml-3 text-gray-300 hover:text-[#DDA01D] transition-colors duration-300 text-sm"
                >
                  Aria@booinvestors.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Boo Investors, LLC. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Serving Phoenix, Scottsdale, Tempe, Chandler, Mesa & Greater Arizona Metro Areas
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
