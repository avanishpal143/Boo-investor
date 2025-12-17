import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import Button from '../components/Button';

interface FAQsProps {
  onNavigate: (page: string) => void;
}

export default function FAQs({ onNavigate }: FAQsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What types of properties do you manage?',
      answer: 'We manage single-family homes, townhouses, and multi-unit residential properties across Phoenix, Scottsdale, Tempe, Chandler, Mesa, and nearby metro areas in Arizona.',
    },
    {
      question: 'Do you work with out-of-state investors?',
      answer: 'Yes, many of our clients are remote investors looking for local expertise. We provide comprehensive management services and detailed reporting so you can confidently invest in Arizona properties from anywhere.',
    },
    {
      question: 'How do you screen tenants?',
      answer: 'We conduct thorough background checks, credit reviews, employment verification, and rental history checks. Our rigorous screening process helps ensure we place quality, reliable tenants in your properties.',
    },
    {
      question: 'Which Arizona cities do you serve?',
      answer: 'We serve Phoenix, Scottsdale, Tempe, Chandler, Mesa, and nearby metro areas throughout the Greater Arizona region.',
    },
    {
      question: 'How do owners receive updates?',
      answer: 'Property owners receive regular financial reports and direct communication with our team. We provide transparent monthly reporting that includes income, expenses, and property performance metrics.',
    },
    {
      question: 'Can you help with new investment purchases?',
      answer: 'Yes, we assist investors with rental-focused acquisition guidance. We can help you identify investment opportunities, evaluate rental potential, and make informed decisions about property purchases in Arizona.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-[#071321] via-[#071321] to-[#0d1f33] text-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Frequently Asked <span className="text-[#DDA01D]">Questions</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Get answers to common questions about our property management and investment services.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <HelpCircle size={48} className="text-[#DDA01D] mx-auto mb-4" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#071321] mb-4">
              Real Investor & Landlord Concerns
            </h2>
            <p className="text-lg text-[#897456]">
              Here are answers to the questions we hear most often from property owners and investors.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#FFEDCB] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#DDA01D]/10 transition-colors duration-300"
                >
                  <h3 className="text-lg font-bold text-[#071321] pr-8">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp size={24} className="text-[#DDA01D]" />
                    ) : (
                      <ChevronDown size={24} className="text-[#DDA01D]" />
                    )}
                  </div>
                </button>
                {openIndex === index && (
                  <div className="px-8 pb-6 pt-2">
                    <p className="text-[#897456] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#FFEDCB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="bg-[#DDA01D] w-16 h-16 rounded-full flex items-center justify-center text-[#071321] mx-auto mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">
                New to Property Investment?
              </h3>
              <p className="text-[#897456] mb-4">
                We guide first-time investors through every step of the rental property journey.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="bg-[#DDA01D] w-16 h-16 rounded-full flex items-center justify-center text-[#071321] mx-auto mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">
                Growing Your Portfolio?
              </h3>
              <p className="text-[#897456] mb-4">
                Scalable solutions designed to support investors with expanding property holdings.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 text-center shadow-md">
              <div className="bg-[#DDA01D] w-16 h-16 rounded-full flex items-center justify-center text-[#071321] mx-auto mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-[#071321] mb-3">
                Out-of-State Investor?
              </h3>
              <p className="text-[#897456] mb-4">
                Local expertise and detailed reporting keep you informed from anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#071321] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Our team is here to answer any questions you have about property management and investment in Arizona.
          </p>
          <Button onClick={() => onNavigate('contact')} variant="primary" size="lg">
            Contact Our Team
          </Button>
        </div>
      </section>
    </div>
  );
}
