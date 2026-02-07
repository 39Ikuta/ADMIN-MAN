import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What services does Saber Logistics offer?',
      answer: 'We offer comprehensive logistics solutions including freight forwarding (air, sea, and land), warehousing and distribution, customs brokerage, supply chain management, and cargo handling services. Our team can customize solutions to meet your specific business needs.'
    },
    {
      question: 'How can I track my shipment?',
      answer: 'We provide real-time tracking for all shipments through our online portal. You will receive tracking information via email once your shipment is processed. You can also contact our customer service team for updates on your shipment status at any time.'
    },
    {
      question: 'What are your operating hours?',
      answer: 'Our customer service team is available 24/7 to assist with urgent matters. Our office hours are Monday to Friday, 8:00 AM to 6:00 PM, and Saturday, 9:00 AM to 2:00 PM. You can reach us anytime through our hotline numbers or email.'
    },
    {
      question: 'Do you handle international shipments?',
      answer: 'Yes, we specialize in both domestic and international freight forwarding. We have partnerships with major carriers and shipping lines worldwide, allowing us to handle shipments to and from virtually any destination globally.'
    },
    {
      question: 'What documents do I need for shipping?',
      answer: 'Required documents vary depending on the type of shipment and destination. Generally, you will need a commercial invoice, packing list, and bill of lading. For international shipments, additional documents such as certificates of origin, export declarations, and import permits may be required. Our customs brokerage team can guide you through the documentation process.'
    },
    {
      question: 'How do you calculate shipping costs?',
      answer: 'Shipping costs are calculated based on several factors including weight, dimensions, destination, service type (air, sea, or land), and any special handling requirements. Contact us with your shipment details for a detailed quote tailored to your needs.'
    },
    {
      question: 'Do you offer warehousing services?',
      answer: 'Yes, we provide modern warehousing facilities with inventory management, order fulfillment, and distribution services. Our warehouses are equipped with security systems and climate control to ensure the safety of your goods.'
    },
    {
      question: 'What is your policy on damaged or lost shipments?',
      answer: 'We take utmost care in handling all shipments. All cargo is insured, and in the rare event of damage or loss, we have a claims process in place. We recommend purchasing additional cargo insurance for high-value items. Our team will assist you with the claims process if needed.'
    },
    {
      question: 'Can you handle specialized or oversized cargo?',
      answer: 'Yes, we have experience handling specialized cargo including oversized items, temperature-sensitive goods, hazardous materials, and high-value cargo. Our team of experts will assess your requirements and provide the appropriate handling and transport solutions.'
    },
    {
      question: 'How do I get a quote for logistics services?',
      answer: 'You can request a quote by contacting us through phone, email, or our website contact form. Provide details about your shipment including origin, destination, dimensions, weight, and any special requirements. We will respond with a competitive quote promptly.'
    }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Find answers to common questions about our logistics services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-red-600 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-8 pb-6 bg-gradient-to-r from-blue-50 to-red-50">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-red-600 text-white p-12 rounded-xl shadow-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Our customer service team is ready to help you with any inquiries
          </p>
          <button className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
