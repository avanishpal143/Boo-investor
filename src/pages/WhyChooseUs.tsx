import { CheckCircle, Target, Shield, TrendingUp, Users2, Award, BarChart } from 'lucide-react';
import Button from '../components/Button';

interface WhyChooseUsProps {
  onNavigate: (page: string) => void;
}

export default function WhyChooseUs({ onNavigate }: WhyChooseUsProps) {
  const reasons = [
    {
      icon: <Target size={36} />,
      title: 'Arizona-Focused Market Expertise',
      description: 'Deep understanding of local market dynamics, rental trends, and neighborhood-specific factors that impact your investment returns.',
    },
    {
      icon: <TrendingUp size={36} />,
      title: 'Investor-First Rental Strategies',
      description: 'Every decision is made with your ROI in mind. We prioritize strategies that maximize your rental income and property value.',
    },
    {
      icon: <BarChart size={36} />,
      title: 'Transparent Communication & Reporting',
      description: 'Detailed monthly reports, real-time updates, and direct access to our team. No surprises, just clear information.',
    },
    {
      icon: <Users2 size={36} />,
      title: 'Professional Tenant Handling',
      description: 'Rigorous screening, responsive service, and proactive relationship management create quality, long-term tenancies.',
    },
    {
      icon: <Shield size={36} />,
      title: 'Scalable Solutions for Growing Portfolios',
      description: 'Whether you own one property or twenty, our systems and processes scale with your investment growth.',
    },
    {
      icon: <Award size={36} />,
      title: 'Long-Term Value-Driven Approach',
      description: 'We focus on sustainable growth and property appreciation, not just short-term gains. Your success is our success.',
    },
  ];

  const differentiators = [
    {
      title: 'Local Expertise',
      description: 'Exclusive focus on Arizona markets means we know the ins and outs of every neighborhood.',
    },
    {
      title: 'Data-Driven Decisions',
      description: 'Market analytics and performance metrics guide every recommendation we make.',
    },
    {
      title: 'Proactive Management',
      description: 'We anticipate issues before they become problems, saving you time and money.',
    },
    {
      title: 'Investor Network',
      description: 'Access to a community of like-minded investors and investment opportunities.',
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Why Choose <span className="text-[#DDA01D]">Boo Investors</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Experience the difference that local expertise, investor-focused service, and transparent communication make in property management.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Six Reasons to Partner With Us
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              We combine local market knowledge with investor-focused strategies to deliver exceptional results.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-[#FFEDCB] rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="bg-[#DDA01D] w-16 h-16 rounded-lg flex items-center justify-center text-[#071321] mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-[#071321] mb-4">{reason.title}</h3>
                <p className="text-[#897456] leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
                What Sets Us Apart
              </h2>
              <p className="text-lg text-[#897456] mb-8 leading-relaxed">
                In a crowded property management market, we stand out by delivering what matters most to investors: results, transparency, and peace of mind.
              </p>
              <div className="space-y-6">
                {differentiators.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle size={24} className="text-[#DDA01D] flex-shrink-0 mr-4 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-[#071321] mb-2">{item.title}</h3>
                      <p className="text-[#897456]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-12 shadow-xl">
              <h3 className="text-2xl font-bold text-[#071321] mb-6 text-center">
                By the Numbers
              </h3>
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#DDA01D] mb-2">100%</div>
                  <p className="text-[#071321] font-semibold">Arizona-Focused</p>
                  <p className="text-[#897456] text-sm">Local expertise you can trust</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#DDA01D] mb-2">24/7</div>
                  <p className="text-[#071321] font-semibold">Support Available</p>
                  <p className="text-[#897456] text-sm">We're here when you need us</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#DDA01D] mb-2">5+</div>
                  <p className="text-[#071321] font-semibold">Service Areas</p>
                  <p className="text-[#897456] text-sm">Covering all major metro areas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#071321] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              The Boo Investors Advantage
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              When you choose Boo Investors, you're not just getting a property manager—you're gaining a strategic partner committed to your long-term investment success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#DDA01D]/10 border-2 border-[#DDA01D] rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-[#DDA01D]">For New Investors</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Guided onboarding and education
                </li>
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Market insights and opportunity identification
                </li>
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Full-service management from day one
                </li>
              </ul>
            </div>
            <div className="bg-[#DDA01D]/10 border-2 border-[#DDA01D] rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-[#DDA01D]">For Experienced Investors</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Portfolio-level strategy and optimization
                </li>
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Advanced analytics and reporting
                </li>
                <li className="flex items-start">
                  <span className="text-[#DDA01D] mr-3">✓</span>
                  Scalable systems that grow with you
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Experience the Boo Investors Difference
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Join successful property owners and investors who trust us with their Arizona rental properties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
              Get Started Today
            </Button>
            <Button onClick={() => onNavigate('testimonials')} variant="outline" size="lg">
              Read Client Success Stories
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
