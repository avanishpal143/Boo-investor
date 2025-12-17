import { Building2, TrendingUp, Users, Wrench, DollarSign, FileCheck, ArrowRight } from 'lucide-react';
import Button from '../components/Button';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      icon: <Building2 size={40} />,
      title: 'Rental Property Management',
      description: 'End-to-end management for single-family homes, multi-family units, and rental communities.',
      features: [
        'Full-service property oversight',
        'Single-family and multi-family units',
        'Rental community management',
        '24/7 property monitoring',
        'Regular property inspections',
      ],
    },
    {
      icon: <TrendingUp size={40} />,
      title: 'Real Estate Investment Support',
      description: 'Guidance for investors looking to buy, hold, or scale rental portfolios in Arizona.',
      features: [
        'Investment opportunity analysis',
        'Portfolio scaling strategies',
        'Market trend insights',
        'ROI optimization guidance',
        'Acquisition consultation',
      ],
    },
    {
      icon: <Users size={40} />,
      title: 'Tenant Placement & Screening',
      description: 'Professional tenant sourcing, background checks, and lease execution.',
      features: [
        'Comprehensive background checks',
        'Credit and employment verification',
        'Rental history reviews',
        'Professional lease execution',
        'Quality tenant sourcing',
      ],
    },
    {
      icon: <Wrench size={40} />,
      title: 'Maintenance & Repairs Coordination',
      description: 'Reliable vendor network to keep properties well-maintained and compliant.',
      features: [
        'Trusted vendor partnerships',
        'Emergency repair response',
        'Preventative maintenance',
        'Quality control oversight',
        'Cost-effective solutions',
      ],
    },
    {
      icon: <DollarSign size={40} />,
      title: 'Rent Collection & Financial Reporting',
      description: 'Timely rent collection with transparent monthly reports for owners.',
      features: [
        'Automated rent collection',
        'Detailed monthly reports',
        'Financial performance tracking',
        'Expense documentation',
        'Transparent accounting',
      ],
    },
    {
      icon: <FileCheck size={40} />,
      title: 'Compliance & Local Regulation Support',
      description: 'We help ensure your property meets Arizona rental laws and regulations.',
      features: [
        'Arizona rental law compliance',
        'Property code adherence',
        'Legal documentation',
        'Regulatory updates',
        'Risk mitigation',
      ],
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Our <span className="text-[#DDA01D]">Services</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Comprehensive property management solutions designed to maximize your rental income and minimize your workload.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="bg-[#DDA01D] w-20 h-20 rounded-xl flex items-center justify-center text-[#071321] mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-[#071321] mb-4">{service.title}</h2>
                  <p className="text-lg text-[#897456] mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-[#071321]">
                        <ArrowRight size={20} className="text-[#DDA01D] mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-[#FFEDCB] rounded-2xl p-12 shadow-lg">
                    <div className="text-center">
                      <div className="text-[#DDA01D] text-6xl font-bold mb-4">
                        0{index + 1}
                      </div>
                      <p className="text-[#071321] font-semibold text-lg">
                        {service.title}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-12 shadow-xl">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-6">
                Customized Solutions for Every Investor
              </h2>
              <p className="text-lg text-[#897456] mb-8 leading-relaxed">
                Whether you own a single rental property or manage a growing portfolio, our services are tailored to meet your specific needs and investment goals.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <div className="bg-[#FFEDCB] rounded-xl p-6">
                  <h3 className="text-2xl font-bold text-[#DDA01D] mb-2">1-5</h3>
                  <p className="text-[#071321] font-semibold">Properties</p>
                  <p className="text-[#897456] text-sm mt-2">Perfect for new investors</p>
                </div>
                <div className="bg-[#FFEDCB] rounded-xl p-6">
                  <h3 className="text-2xl font-bold text-[#DDA01D] mb-2">5-20</h3>
                  <p className="text-[#071321] font-semibold">Properties</p>
                  <p className="text-[#897456] text-sm mt-2">Growing portfolios</p>
                </div>
                <div className="bg-[#FFEDCB] rounded-xl p-6">
                  <h3 className="text-2xl font-bold text-[#DDA01D] mb-2">20+</h3>
                  <p className="text-[#071321] font-semibold">Properties</p>
                  <p className="text-[#897456] text-sm mt-2">Large-scale management</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Experience Professional Property Management?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let's discuss how our services can help maximize your rental property returns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
              Get Started Today
            </Button>
            <Button onClick={() => onNavigate('how-it-works')} variant="outline" size="lg">
              See How It Works
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
