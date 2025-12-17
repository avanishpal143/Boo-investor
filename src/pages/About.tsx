import { Target, Users, TrendingUp, Award } from 'lucide-react';
import Button from '../components/Button';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const values = [
    {
      icon: <Target size={32} />,
      title: 'Local Market Expertise',
      description: 'Deep understanding of Arizona\'s rental market dynamics and opportunities.',
    },
    {
      icon: <Users size={32} />,
      title: 'Tenant-First Management',
      description: 'Building lasting relationships through professional, responsive tenant care.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Data-Driven Strategies',
      description: 'Investment decisions backed by market research and performance analytics.',
    },
    {
      icon: <Award size={32} />,
      title: 'Long-Term Value',
      description: 'Focused on sustainable growth and maximizing property potential.',
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              About <span className="text-[#DDA01D]">Boo Investors</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Professional real estate investment and property management company focused on rental housing solutions across Arizona.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-lg text-[#897456] leading-relaxed">
                <p>
                  Boo Investors is a real estate investment and property management company focused on rental housing solutions across Arizona. We help property owners, landlords, and investors manage residential properties efficiently while ensuring consistent returns and stress-free ownership.
                </p>
                <p>
                  Our approach combines local market expertise, tenant-first management, and data-driven investment strategies to unlock long-term value from every property.
                </p>
                <p>
                  Whether you're a first-time landlord or a seasoned investor, we provide the expertise and support you need to succeed in Arizona's dynamic rental market.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#FFEDCB] rounded-2xl p-12 shadow-xl">
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="bg-[#DDA01D] rounded-lg p-3 mr-4">
                      <Target size={28} className="text-[#071321]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#071321] mb-2">Our Mission</h3>
                      <p className="text-[#897456]">
                        To empower property owners with professional management that maximizes returns and minimizes stress.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-[#DDA01D] rounded-lg p-3 mr-4">
                      <Award size={28} className="text-[#071321]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#071321] mb-2">Our Vision</h3>
                      <p className="text-[#897456]">
                        To be Arizona's most trusted partner for rental property investment and management excellence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-[#DDA01D] w-16 h-16 rounded-lg flex items-center justify-center text-[#071321] mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-[#071321] mb-4">{value.title}</h3>
                <p className="text-[#897456] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#071321] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Why We're Different
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-1 mr-4 mt-1">
                    <div className="w-2 h-2 bg-[#071321] rounded-full"></div>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Arizona-focused expertise with deep knowledge of local markets
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-1 mr-4 mt-1">
                    <div className="w-2 h-2 bg-[#071321] rounded-full"></div>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Investor-first approach that prioritizes your financial goals
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-1 mr-4 mt-1">
                    <div className="w-2 h-2 bg-[#071321] rounded-full"></div>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Transparent communication with detailed monthly reporting
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="bg-[#DDA01D] rounded-full p-1 mr-4 mt-1">
                    <div className="w-2 h-2 bg-[#071321] rounded-full"></div>
                  </div>
                  <p className="text-gray-300 text-lg">
                    Scalable solutions that grow with your investment portfolio
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#DDA01D]/10 rounded-2xl p-12 border-2 border-[#DDA01D]">
              <h3 className="text-2xl font-bold mb-6 text-[#DDA01D]">
                Serving Arizona's Top Markets
              </h3>
              <ul className="space-y-3 text-lg">
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Phoenix
                </li>
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Scottsdale
                </li>
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Tempe
                </li>
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Chandler
                </li>
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Mesa
                </li>
                <li className="flex items-center">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Greater Arizona Metro Areas
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let's discuss how we can help you achieve your real estate investment goals.
          </p>
          <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
            Schedule a Consultation
          </Button>
        </div>
      </section>
    </div>
  );
}
