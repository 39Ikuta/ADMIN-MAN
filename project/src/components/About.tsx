import { Award, Target, Eye } from 'lucide-react';

function About() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About Saber Logistics</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in comprehensive logistics solutions, delivering excellence since our establishment
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-blue-600 rounded-lg mr-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-blue-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To provide reliable, efficient, and cost-effective logistics solutions that exceed our clients' expectations.
              We are committed to building long-term partnerships through exceptional service, innovative solutions, and
              unwavering dedication to quality.
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-xl shadow-lg">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-red-600 rounded-lg mr-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-red-900">Our Vision</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To be the leading logistics provider in the region, recognized for our commitment to excellence,
              sustainability, and customer satisfaction. We strive to continuously innovate and adapt to the
              evolving needs of the global supply chain industry.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white p-12 rounded-xl shadow-2xl mb-16">
          <h2 className="text-4xl font-bold mb-8 text-center">Why Partner With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Industry Expertise</h3>
              <p className="text-blue-100">
                Years of experience in freight forwarding, warehousing, and supply chain management
              </p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Customer-Centric</h3>
              <p className="text-blue-100">
                Dedicated team focused on understanding and meeting your unique logistics needs
              </p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-3">Reliable Network</h3>
              <p className="text-blue-100">
                Extensive partnerships and resources to ensure seamless global logistics operations
              </p>
            </div>
          </div>
        </div>

        <div className="prose max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Saber Logistics was founded with a simple yet powerful vision: to transform the logistics industry
            through exceptional service, innovative solutions, and unwavering commitment to our clients' success.
            What started as a small operation has grown into a comprehensive logistics provider serving diverse
            industries across the region.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Today, we pride ourselves on our ability to handle complex supply chain challenges while maintaining
            the personal touch that has been our hallmark from day one. Our team of experienced professionals works
            tirelessly to ensure every shipment, every warehouse operation, and every client interaction meets the
            highest standards of excellence.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
