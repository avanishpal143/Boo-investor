import { Search, DollarSign, Users, Settings, BarChart3 } from 'lucide-react';
import Button from '../components/Button';

interface HowItWorksProps {
  onNavigate: (page: string) => void;
}

export default function HowItWorks({ onNavigate }: HowItWorksProps) {
  const steps = [
    {
      number: '01',
      icon: <Search size={40} />,
      title: 'Property Evaluation',
      description: 'We assess your property\'s rental potential and investment goals.',
      details: [
        'Comprehensive property inspection',
        'Market analysis and rental projections',
        'Investment goal assessment',
        'Customized strategy recommendations',
      ],
    },
    {
      number: '02',
      icon: <DollarSign size={40} />,
      title: 'Strategy & Pricing',
      description: 'Rental pricing and management strategy tailored to your market.',
      details: [
        'Competitive rental pricing analysis',
        'Market positioning strategy',
        'Revenue optimization planning',
        'Management approach customization',
      ],
    },
    {
      number: '03',
      icon: <Users size={40} />,
      title: 'Tenant Placement',
      description: 'Marketing, screening, and onboarding of quality tenants.',
      details: [
        'Professional property marketing',
        'Thorough tenant screening process',
        'Background and credit checks',
        'Lease preparation and execution',
      ],
    },
    {
      number: '04',
      icon: <Settings size={40} />,
      title: 'Ongoing Management',
      description: 'Day-to-day operations, maintenance coordination, and rent handling.',
      details: [
        'Rent collection and processing',
        'Maintenance request coordination',
        'Vendor management and oversight',
        'Tenant communication and support',
      ],
    },
    {
      number: '05',
      icon: <BarChart3 size={40} />,
      title: 'Performance Monitoring',
      description: 'Regular reporting and optimization to maximize ROI.',
      details: [
        'Monthly financial reporting',
        'Performance analytics and insights',
        'Continuous optimization strategies',
        'Regular property reviews',
      ],
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              How It <span className="text-[#DDA01D]">Works</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our proven 5-step process delivers consistent results for property owners and investors across Arizona.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center mb-6">
                      <div className="bg-[#DDA01D] text-[#071321] w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                        {step.number}
                      </div>
                      <div className="bg-[#FFEDCB] w-16 h-16 rounded-xl flex items-center justify-center text-[#DDA01D]">
                        {step.icon}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-[#071321] mb-4">{step.title}</h2>
                    <p className="text-lg text-[#897456] mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    <ul className="space-y-3">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="bg-[#DDA01D] rounded-full p-1 mr-3 mt-1.5">
                            <div className="w-2 h-2 bg-[#071321] rounded-full"></div>
                          </div>
                          <span className="text-[#071321]">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="bg-[#FFEDCB] rounded-2xl p-12 shadow-lg hover:shadow-2xl transition-all duration-300">
                      <div className="aspect-square flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-[#DDA01D] mb-4">
                            {step.icon}
                          </div>
                          <div className="text-[#071321] text-7xl font-bold mb-4">
                            {step.number}
                          </div>
                          <p className="text-[#071321] font-bold text-xl">
                            {step.title}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-24 bg-[#DDA01D]/30 mt-12"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
              A Seamless Experience From Start to Finish
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Our process is designed to be straightforward, transparent, and results-driven.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-4xl font-bold text-[#DDA01D] mb-4">Fast</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">Quick Onboarding</h3>
              <p className="text-[#897456]">
                Get started within days with our streamlined onboarding process.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-4xl font-bold text-[#DDA01D] mb-4">Clear</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">Transparent Communication</h3>
              <p className="text-[#897456]">
                Stay informed with regular updates and detailed reporting.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="text-4xl font-bold text-[#DDA01D] mb-4">Proven</div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">Reliable Results</h3>
              <p className="text-[#897456]">
                Consistent performance backed by local market expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Take the first step toward stress-free property management and maximized returns.
          </p>
          <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
            Schedule Your Property Evaluation
          </Button>
        </div>
      </section>
    </div>
  );
}
