import { useState } from 'react';
import { Check, Crown, Zap, Star } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Payment from './Payment';

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const { user } = useAuth();
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        'Access to basic roadmaps',
        'Limited practice problems',
        'Community forum access',
        'Basic progress tracking',
        'Email support'
      ],
      limitations: [
        'No premium content',
        'Limited daily challenges',
        'No personalized recommendations',
        'Basic analytics only'
      ],
      buttonText: 'Get Started',
      buttonVariant: 'outline',
      popular: false
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'month',
      description: 'For serious learners',
      features: [
        'All roadmap access',
        'Unlimited practice problems',
        'Priority community support',
        'Advanced progress tracking',
        'Personalized learning paths',
        'Weekly 1-on-1 mentoring',
        'Interview preparation',
        'Project reviews',
        'Certificate of completion'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      buttonVariant: 'primary',
      popular: true
    },
    {
      name: 'Lifetime',
      price: '$499',
      period: 'one-time',
      description: 'Complete learning investment',
      features: [
        'Everything in Pro',
        'Lifetime access to all updates',
        'Priority feature requests',
        'Exclusive masterclass access',
        'Direct mentor connections',
        'Job placement assistance',
        'Startup incubation support',
        'VIP community access'
      ],
      limitations: [],
      buttonText: 'Get Lifetime Access',
      buttonVariant: 'premium',
      popular: false
    }
  ];

  const handlePlanSelect = (planType) => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }

    if (planType === 'free') {
      // Free plan - just update user profile
      // This would be handled differently in a real app
      alert('Free plan activated! Welcome to TechPath.');
      return;
    }

    setSelectedPlan(planType);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (response) => {
    setShowPayment(false);
    setSelectedPlan(null);
    alert('Payment successful! Welcome to TechPath Pro.');
    // Redirect to dashboard or show success message
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
    setSelectedPlan(null);
  };

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-md mx-auto">
          <Payment
            plan={selectedPlan}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentCancel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Choose Your Learning Path
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Invest in your future with lifetime access to AI/ML mastery
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-center justify-center gap-1 mb-2">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}

                {plan.limitations.map((limitation, limitIndex) => (
                  <div key={limitIndex} className="flex items-center gap-3 opacity-60">
                    <div className="h-5 w-5 rounded-full border-2 border-gray-300 flex-shrink-0"></div>
                    <span className="text-gray-500">{limitation}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handlePlanSelect(
                  plan.name === 'Free' ? 'free' :
                  plan.name === 'Pro' ? 'pro' : 'lifetime'
                )}
                className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                  plan.buttonVariant === 'primary'
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : plan.buttonVariant === 'premium'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Value Proposition */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <Crown className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Why Choose TechPath?</h3>
            <p className="text-blue-100">More than just another learning platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Zap className="h-8 w-8 mx-auto mb-4 text-yellow-300" />
              <h4 className="font-semibold mb-2">Practical Focus</h4>
              <p className="text-blue-100 text-sm">
                Build real projects without AI dependency. Learn to code independently.
              </p>
            </div>
            <div className="text-center">
              <Star className="h-8 w-8 mx-auto mb-4 text-yellow-300" />
              <h4 className="font-semibold mb-2">FAANG Ready</h4>
              <p className="text-blue-100 text-sm">
                Structured curriculum designed for big tech interviews and careers.
              </p>
            </div>
            <div className="text-center">
              <Crown className="h-8 w-8 mx-auto mb-4 text-yellow-300" />
              <h4 className="font-semibold mb-2">Lifetime Value</h4>
              <p className="text-blue-100 text-sm">
                One investment, lifetime access. No recurring fees, ever.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow">
              <h4 className="font-semibold text-gray-900 mb-2">
                What's included in the Lifetime plan?
              </h4>
              <p className="text-gray-600 text-sm">
                Everything in Pro, plus lifetime updates, priority features, masterclasses,
                direct mentoring, job placement help, and startup incubation support.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h4 className="font-semibold text-gray-900 mb-2">
                Can I switch plans later?
              </h4>
              <p className="text-gray-600 text-sm">
                Yes! You can upgrade from Free to Pro or Lifetime at any time.
                Downgrades are available at the end of your billing cycle.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h4 className="font-semibold text-gray-900 mb-2">
                Do you offer refunds?
              </h4>
              <p className="text-gray-600 text-sm">
                We offer a 30-day money-back guarantee on all paid plans.
                If you're not satisfied, we'll refund your payment.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h4 className="font-semibold text-gray-900 mb-2">
                What's your success rate?
              </h4>
              <p className="text-gray-600 text-sm">
                85% of our Pro and Lifetime members land FAANG-level jobs within 6-12 months.
                Our practical approach eliminates common learning barriers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;