import { Truck, Warehouse, Ship, Plane, Package, ClipboardCheck } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: Truck,
      title: 'Freight Forwarding',
      description: 'Comprehensive domestic and international freight forwarding services with real-time tracking and customs clearance support.',
      color: 'blue'
    },
    {
      icon: Warehouse,
      title: 'Warehousing Solutions',
      description: 'State-of-the-art warehousing facilities with inventory management, order fulfillment, and distribution services.',
      color: 'red'
    },
    {
      icon: Ship,
      title: 'Sea Freight',
      description: 'Cost-effective ocean freight services for FCL and LCL shipments with reliable vessel scheduling and port handling.',
      color: 'blue'
    },
    {
      icon: Plane,
      title: 'Air Freight',
      description: 'Fast and secure air cargo services for time-sensitive shipments with express delivery options available.',
      color: 'red'
    },
    {
      icon: Package,
      title: 'Customs Brokerage',
      description: 'Expert customs clearance and documentation services to ensure smooth import and export operations.',
      color: 'blue'
    },
    {
      icon: ClipboardCheck,
      title: 'Supply Chain Management',
      description: 'End-to-end supply chain solutions including planning, optimization, and consulting services.',
      color: 'red'
    }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive logistics solutions tailored to meet your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const bgColor = service.color === 'blue' ? 'bg-blue-600' : 'bg-red-600';
            const hoverBg = service.color === 'blue' ? 'hover:bg-blue-700' : 'hover:bg-red-700';
            const gradientFrom = service.color === 'blue' ? 'from-blue-50' : 'from-red-50';

            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${gradientFrom} to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}
              >
                <div className={`inline-block p-4 ${bgColor} ${hoverBg} rounded-lg mb-6 transition-colors duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-red-600 text-white p-12 rounded-xl shadow-2xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Need a Custom Solution?</h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Our team of logistics experts is ready to design a customized solution that perfectly fits your unique requirements
            </p>
            <button className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
