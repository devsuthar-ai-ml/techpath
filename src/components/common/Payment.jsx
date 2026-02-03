import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { CreditCard, CheckCircle, XCircle } from 'lucide-react';

const Payment = ({ plan, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user, updateUserProfile } = useAuth();

  const plans = {
    pro: {
      name: 'Pro Plan',
      price: 2999, // ₹2999/year
      duration: 'year',
      features: ['All roadmaps', 'Unlimited practice', 'Priority support', 'Personalized learning']
    },
    lifetime: {
      name: 'Lifetime Access',
      price: 14999, // ₹14999 one-time
      duration: 'lifetime',
      features: ['Everything in Pro', 'Lifetime updates', 'VIP support', 'Exclusive content']
    }
  };

  const selectedPlan = plans[plan];

  const handlePayment = async () => {
    if (!user) {
      setError('Please login to continue with payment');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Initialize Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: selectedPlan.price * 100, // Amount in paisa
        currency: 'INR',
        name: 'TechPath',
        description: `${selectedPlan.name} - ${selectedPlan.duration}`,
        image: '/logo.png',
        handler: async function (response) {
          // Payment successful
          try {
            // Update user subscription in database
            await updateUserProfile({
              subscription: plan,
              paymentId: response.razorpay_payment_id,
              subscriptionDate: new Date(),
              amount: selectedPlan.price
            });

            onSuccess && onSuccess(response);
          } catch (error) {
            console.error('Error updating subscription:', error);
            setError('Payment successful but failed to update subscription. Please contact support.');
          }
        },
        prefill: {
          name: user.displayName || '',
          email: user.email,
          contact: user.phoneNumber || ''
        },
        theme: {
          color: '#3B82F6'
        },
        modal: {
          ondismiss: function() {
            onCancel && onCancel();
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment initialization error:', error);
      setError('Failed to initialize payment. Please try again.');
    }

    setLoading(false);
  };

  if (!selectedPlan) {
    return (
      <div className="text-center py-8">
        <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <p className="text-gray-600">Invalid plan selected</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <CreditCard className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900">{selectedPlan.name}</h2>
        <div className="mt-2">
          <span className="text-3xl font-bold text-gray-900">₹{selectedPlan.price.toLocaleString()}</span>
          <span className="text-gray-600 ml-1">
            {selectedPlan.duration === 'lifetime' ? 'one-time' : `per ${selectedPlan.duration}`}
          </span>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-4 text-sm">
          {error}
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">What's included:</h3>
        <ul className="space-y-2">
          {selectedPlan.features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-700">
              <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Processing...
          </div>
        ) : (
          `Pay ₹${selectedPlan.price.toLocaleString()}`
        )}
      </button>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          Secure payment powered by Razorpay
        </p>
        <p className="text-xs text-gray-500 mt-1">
          30-day money back guarantee
        </p>
      </div>
    </div>
  );
};

export default Payment;