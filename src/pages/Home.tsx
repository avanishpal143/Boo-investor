import { Building2, TrendingUp, Users, Wrench, DollarSign, FileCheck, ArrowRight, MapPin, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      icon: <Building2 size={32} />,
      title: 'Rental Property Management',
      description: 'End-to-end management for single-family homes, multi-family units, and rental communities.',
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Real Estate Investment Support',
      description: 'Guidance for investors looking to buy, hold, or scale rental portfolios in Arizona.',
    },
    {
      icon: <Users size={32} />,
      title: 'Tenant Placement & Screening',
      description: 'Professional tenant sourcing, background checks, and lease execution.',
    },
    {
      icon: <Wrench size={32} />,
      title: 'Maintenance & Repairs Coordination',
      description: 'Reliable vendor network to keep properties well-maintained and compliant.',
    },
    {
      icon: <DollarSign size={32} />,
      title: 'Rent Collection & Financial Reporting',
      description: 'Timely rent collection with transparent monthly reports for owners.',
    },
    {
      icon: <FileCheck size={32} />,
      title: 'Compliance & Local Regulation Support',
      description: 'We help ensure your property meets Arizona rental laws and regulations.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Property Evaluation',
      description: 'We assess your property\'s rental potential and investment goals.',
    },
    {
      number: '02',
      title: 'Strategy & Pricing',
      description: 'Rental pricing and management strategy tailored to your market.',
    },
    {
      number: '03',
      title: 'Tenant Placement',
      description: 'Marketing, screening, and onboarding of quality tenants.',
    },
    {
      number: '04',
      title: 'Ongoing Management',
      description: 'Day-to-day operations, maintenance coordination, and rent handling.',
    },
    {
      number: '05',
      title: 'Performance Monitoring',
      description: 'Regular reporting and optimization to maximize ROI.',
    },
  ];

  const benefits = [
    'Arizona-focused market expertise',
    'Investor-first rental strategies',
    'Transparent communication & reporting',
    'Professional tenant handling',
    'Scalable solutions for growing portfolios',
    'Long-term value-driven approach',
  ];

  const locations = ['Phoenix', 'Scottsdale', 'Tempe', 'Chandler', 'Mesa', 'Greater Arizona Metro Areas'];

  const testimonials = [
    {
      name: 'Michael R.',
      location: 'Scottsdale',
      quote: 'Boo Investors helped stabilize my rental income within months. Highly professional team.',
    },
    {
      name: 'Sarah L.',
      location: 'Phoenix',
      quote: 'I no longer worry about tenants or maintenance. Everything is handled smoothly.',
    },
    {
      name: 'Daniel K.',
      location: 'Tempe',
      quote: 'Great communication and clear reporting. Perfect for out-of-state investors.',
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#DDA01D] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#DDA01D] rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Smart Housing Investments &<br />
              <span className="text-[#DDA01D]">Rental Management</span> in Arizona
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
              Helping property owners and investors maximize rental income through professional management across Phoenix, Scottsdale, Tempe, Chandler & nearby cities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('contact')} size="lg">
                Get Started
              </Button>
              <Button onClick={() => onNavigate('contact')} variant="outline" size="lg">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Areas We Serve
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Providing exceptional property management across Arizona's top metro areas
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {locations.map((location, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <MapPin size={28} className="text-[#DDA01D] mx-auto mb-3" />
                <h3 className="text-[#071321] font-semibold">{location}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Comprehensive property management solutions designed for investors and property owners
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#FFEDCB] rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-[#DDA01D]"
              >
                <div className="bg-[#DDA01D] w-16 h-16 rounded-lg flex items-center justify-center text-[#071321] mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#071321] mb-4">{service.title}</h3>
                <p className="text-[#897456] leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => onNavigate('services')} size="lg">
              View All Services <ArrowRight className="inline ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#071321] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Our proven 5-step process to maximize your rental property returns
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-[#DDA01D] text-[#071321] w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => onNavigate('how-it-works')} variant="primary" size="lg">
              Learn More About Our Process
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Why Choose Boo Investors
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              We combine local expertise with investor-focused strategies
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center bg-[#FFEDCB] rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <CheckCircle size={24} className="text-[#DDA01D] flex-shrink-0 mr-4" />
                <p className="text-[#071321] font-semibold">{benefit}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => onNavigate('why-choose-us')} size="lg">
              Discover Our Advantage
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-[#897456] max-w-2xl mx-auto">
              Trusted by property owners and investors across Arizona
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="text-[#DDA01D] text-5xl mb-4">"</div>
                <p className="text-[#071321] mb-6 leading-relaxed italic">{testimonial.quote}</p>
                <div className="pt-4 border-t border-gray-200">
                  <p className="font-bold text-[#071321]">{testimonial.name}</p>
                  <p className="text-[#897456] text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button onClick={() => onNavigate('testimonials')} variant="outline" size="lg">
              Read More Success Stories
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-[#071321] to-[#0d1f33] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Maximize Your Rental Property Returns?
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Partner with Arizona's trusted property management experts and start seeing consistent returns on your investment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
              Talk to Our Team
            </Button>
            <Button onClick={() => onNavigate('contact')} variant="outline" size="lg">
              Start Managing Smarter
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
