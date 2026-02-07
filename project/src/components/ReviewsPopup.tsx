import { X, Star } from 'lucide-react';

interface ReviewsPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

function ReviewsPopup({ isOpen, onClose }: ReviewsPopupProps) {
  if (!isOpen) return null;

  const reviews = [
    {
      name: 'Maria Santos',
      company: 'ABC Trading Inc.',
      rating: 5,
      comment: 'Excellent service! Saber Logistics handled our international shipments with utmost professionalism. Highly recommended!',
      date: 'October 2024'
    },
    {
      name: 'John Reyes',
      company: 'Global Exports Corp',
      rating: 5,
      comment: 'Very reliable and efficient. Our goods always arrive on time and in perfect condition.',
      date: 'September 2024'
    },
    {
      name: 'Lisa Chen',
      company: 'Retail Solutions',
      rating: 5,
      comment: 'Outstanding customer service and competitive rates. They truly understand our business needs.',
      date: 'August 2024'
    },
    {
      name: 'Robert Garcia',
      company: 'Manufacturing Plus',
      rating: 5,
      comment: 'Professional team with great attention to detail. They make logistics simple and stress-free.',
      date: 'July 2024'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-red-600 text-white p-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold">Customer Reviews</h2>
          <button
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all duration-200"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-red-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic leading-relaxed">"{review.comment}"</p>
                <div className="border-t border-gray-300 pt-3">
                  <p className="font-bold text-blue-900">{review.name}</p>
                  <p className="text-sm text-gray-600">{review.company}</p>
                  <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center p-6 bg-blue-100 rounded-lg">
            <p className="text-lg font-semibold text-blue-900 mb-2">
              Join hundreds of satisfied clients!
            </p>
            <p className="text-gray-700">
              Experience the Saber Logistics difference today
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewsPopup;
