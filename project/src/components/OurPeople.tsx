import { Users, Target, Award, Heart } from 'lucide-react';

function OurPeople() {
  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our People</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Meet the dedicated team behind Saber Logistics' success
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white p-12 rounded-xl shadow-2xl mb-16">
          <div className="text-center max-w-4xl mx-auto">
            <Users className="w-16 h-16 mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Our Team Philosophy</h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              At Saber Logistics, our people are our greatest asset. We believe that exceptional service comes from
              passionate, skilled professionals who are committed to excellence and customer satisfaction. Our team
              combines years of industry experience with innovative thinking to deliver logistics solutions that exceed expectations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-blue-600 rounded-full">
                <Target className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">Expertise</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Our team consists of certified logistics professionals with extensive industry knowledge and experience
              in freight forwarding, customs, and supply chain management.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-red-600 rounded-full">
                <Award className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-red-900 mb-4 text-center">Dedication</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Every team member is committed to providing outstanding service, ensuring timely deliveries,
              and maintaining the highest standards of professionalism in every interaction.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-2">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-blue-600 rounded-full">
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">Customer Focus</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              We prioritize building strong relationships with our clients, understanding their unique needs,
              and delivering personalized logistics solutions that drive their business success.
            </p>
          </div>
        </div>

        <div className="bg-white p-12 rounded-xl shadow-lg mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Key Contact Person</h2>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-red-50 p-8 rounded-xl shadow-md">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-red-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">TF</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Tricia Mae Flores</h3>
                <p className="text-lg text-gray-600 mt-2">Contact Person</p>
              </div>
              <div className="space-y-3 bg-white p-6 rounded-lg">
                <div className="flex items-center justify-center">
                  <span className="font-semibold text-gray-900 mr-2">Mobile:</span>
                  <span className="text-blue-600">0906-391-9619 (Globe)</span>
                </div>
                <p className="text-center text-gray-600 text-sm">
                  Available to assist with inquiries and provide logistics solutions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-red-600 p-12 rounded-xl shadow-2xl text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-3xl font-bold mb-6">Our Values</h3>
              <ul className="space-y-4 text-blue-100">
                <li className="flex items-start">
                  <span className="text-white font-bold mr-3">→</span>
                  <span>Integrity and transparency in all business dealings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white font-bold mr-3">→</span>
                  <span>Continuous learning and professional development</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white font-bold mr-3">→</span>
                  <span>Collaboration and teamwork across all departments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-white font-bold mr-3">→</span>
                  <span>Innovation in logistics solutions and processes</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6">Join Our Team</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                We are always looking for talented, passionate individuals to join the Saber Logistics family.
                If you are interested in a career in logistics and want to be part of a dynamic, growing company,
                we would love to hear from you.
              </p>
              <button className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Career Opportunities
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OurPeople;
