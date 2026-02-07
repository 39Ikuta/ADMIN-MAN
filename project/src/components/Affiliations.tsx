import { Building2, Award, Handshake } from 'lucide-react';

function Affiliations() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Affiliations & Partnerships</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Proud members of leading industry organizations and trusted partners with global logistics networks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg text-center">
            <div className="inline-block p-4 bg-blue-600 rounded-full mb-6">
              <Building2 className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Industry Associations</h3>
            <p className="text-gray-700 leading-relaxed">
              Active members of national and international freight forwarding and logistics associations
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-xl shadow-lg text-center">
            <div className="inline-block p-4 bg-red-600 rounded-full mb-6">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-red-900 mb-4">Certifications</h3>
            <p className="text-gray-700 leading-relaxed">
              Certified and compliant with international quality and safety standards in logistics operations
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg text-center">
            <div className="inline-block p-4 bg-blue-600 rounded-full mb-6">
              <Handshake className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Global Network</h3>
            <p className="text-gray-700 leading-relaxed">
              Strategic partnerships with leading carriers, shipping lines, and logistics providers worldwide
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white p-12 rounded-xl shadow-2xl mb-12">
          <h2 className="text-4xl font-bold mb-8 text-center">Our Commitment to Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Industry Standards</h3>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  ISO certified quality management systems
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Compliance with international trade regulations
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Regular audits and continuous improvement programs
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Environmental sustainability initiatives
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Partnership Benefits</h3>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Access to extensive global logistics network
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Competitive rates through strategic carrier relationships
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Priority handling and dedicated support services
                </li>
                <li className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  Latest industry insights and best practices
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center bg-gray-50 p-12 rounded-xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Interested in Partnership?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We are always looking to expand our network with reliable partners who share our commitment to excellence
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-red-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}

export default Affiliations;
