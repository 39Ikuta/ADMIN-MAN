import { Mail, Phone, Smartphone, MapPin } from 'lucide-react';

function Contact() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team for inquiries, quotes, or support
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-start">
                <div className="p-3 bg-blue-600 rounded-lg mr-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">Email</h3>
                  <a
                    href="mailto:saberlogisticsinc@gmail.com"
                    className="text-lg text-gray-700 hover:text-blue-600 transition-colors duration-200"
                  >
                    saberlogisticsinc@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-start">
                <div className="p-3 bg-red-600 rounded-lg mr-6">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-3">Mobile Numbers</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-lg text-gray-700 font-semibold">0932-440-3581 (Smart)</p>
                      <p className="text-sm text-gray-600">Company Number</p>
                    </div>
                    <div className="mt-3">
                      <p className="text-lg text-gray-700 font-semibold">0906-391-9619 (Globe)</p>
                      <p className="text-sm text-gray-600">Tricia Mae Flores</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-start">
                <div className="p-3 bg-blue-600 rounded-lg mr-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-3">Landline</h3>
                  <p className="text-lg text-gray-700">047-250-5665</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-start">
                <div className="p-3 bg-red-600 rounded-lg mr-6">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-3">Business Hours</h3>
                  <div className="space-y-1 text-gray-700">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 2:00 PM</p>
                    <p className="text-sm text-gray-600 mt-2">24/7 Emergency Support Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-red-600 p-8 rounded-xl shadow-2xl text-white">
            <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Submit Message
              </button>
            </form>
          </div>
        </div>

        <div className="bg-gray-50 p-12 rounded-xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Office</h2>
          <p className="text-lg text-gray-600 mb-6">
            We welcome you to visit our office for in-person consultations and discussions
          </p>
          <p className="text-gray-700 italic">
            Please call ahead to schedule an appointment
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
