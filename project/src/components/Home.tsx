import { useState } from 'react';
import { Truck, Package, Globe, Star } from 'lucide-react';
import ReviewsPopup from './ReviewsPopup';

function Home() {
  const [showReviews, setShowReviews] = useState(false);

  return (
    <div className="relative">
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-red-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Your Trusted Logistics Partner
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Delivering excellence in freight forwarding, warehousing, and supply chain solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowReviews(true)}
                className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                View Customer Reviews
              </button>
              <button className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 transform hover:-translate-y-2 shadow-lg">
              <div className="inline-block p-4 bg-blue-600 rounded-full mb-4">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Fast Delivery</h3>
              <p className="text-gray-700 leading-relaxed">
                Reliable and timely freight forwarding services to meet your business needs
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-red-50 hover:bg-red-100 transition-all duration-200 transform hover:-translate-y-2 shadow-lg">
              <div className="inline-block p-4 bg-red-600 rounded-full mb-4">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-red-900 mb-3">Secure Handling</h3>
              <p className="text-gray-700 leading-relaxed">
                Professional warehousing and cargo handling with maximum security
              </p>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-200 transform hover:-translate-y-2 shadow-lg">
              <div className="inline-block p-4 bg-blue-600 rounded-full mb-4">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-3">Global Network</h3>
              <p className="text-gray-700 leading-relaxed">
                Extensive logistics network for seamless international shipping
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-red-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Saber Logistics?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <p className="text-gray-700 font-semibold">Years Experience</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-red-600 mb-2">5000+</div>
              <p className="text-gray-700 font-semibold">Deliveries Made</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-gray-700 font-semibold">Customer Support</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-center items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 font-semibold">Top Rated Service</p>
            </div>
          </div>
        </div>
      </section>

      <ReviewsPopup isOpen={showReviews} onClose={() => setShowReviews(false)} />
    </div>
  );
}

export default Home;
