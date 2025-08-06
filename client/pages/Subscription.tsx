import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  RotateCcw, 
  Calendar,
  Star,
  Crown,
  Check
} from "lucide-react";

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  features: string[];
  items: Array<{
    name: string;
    quantity: string;
  }>;
  discount?: number;
  popular?: boolean;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'daily-milk',
    name: 'Daily Fresh Milk',
    description: 'Fresh milk delivered every morning',
    price: 1800,
    originalPrice: 2100,
    frequency: 'monthly',
    discount: 15,
    features: [
      'Fresh farm milk',
      'Daily doorstep delivery',
      'Quality guaranteed',
      'Skip/pause anytime'
    ],
    items: [
      { name: 'Fresh Milk', quantity: '1L daily' }
    ]
  },
  {
    id: 'weekly-grocery',
    name: 'Weekly Grocery Box',
    description: 'Essential groceries delivered weekly',
    price: 2500,
    originalPrice: 3000,
    frequency: 'monthly',
    discount: 20,
    popular: true,
    features: [
      'Essential groceries',
      'Customizable basket',
      'Weekly delivery',
      'Best prices guaranteed'
    ],
    items: [
      { name: 'Rice', quantity: '5kg' },
      { name: 'Dal', quantity: '2kg' },
      { name: 'Oil', quantity: '1L' },
      { name: 'Vegetables', quantity: 'Weekly mix' }
    ]
  },
  {
    id: 'fruit-box',
    name: 'Fresh Fruit Box',
    description: 'Seasonal fruits delivered twice a week',
    price: 1200,
    frequency: 'monthly',
    features: [
      'Seasonal fresh fruits',
      'Twice weekly delivery',
      'Premium quality',
      'Variety guaranteed'
    ],
    items: [
      { name: 'Seasonal Fruits', quantity: '2kg mix' },
      { name: 'Premium Fruits', quantity: 'Weekly' }
    ]
  },
  {
    id: 'premium-combo',
    name: 'Premium Family Combo',
    description: 'Complete family package with everything you need',
    price: 4500,
    originalPrice: 5500,
    frequency: 'monthly',
    discount: 25,
    features: [
      'Complete family package',
      'Daily & weekly items',
      'Premium products',
      'Maximum savings',
      'Priority delivery',
      'Dedicated support'
    ],
    items: [
      { name: 'Daily Milk', quantity: '1L' },
      { name: 'Weekly Groceries', quantity: 'Full basket' },
      { name: 'Fresh Vegetables', quantity: '3kg weekly' },
      { name: 'Fruits', quantity: '2kg weekly' }
    ]
  }
];

export default function Subscription() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubscribe = (planId: string) => {
    const plan = subscriptionPlans.find(p => p.id === planId);
    if (plan) {
      navigate('/subscription-checkout', { 
        state: { plan }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Link to="/home">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
              <RotateCcw className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Subscriptions</h1>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-4 py-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white mt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Save with Smart Subscriptions</h2>
          <p className="text-purple-100 mb-4">
            Get regular deliveries and save up to 25% on your everyday essentials
          </p>
          <div className="flex justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Check className="w-4 h-4" />
              <span>Skip anytime</span>
            </div>
            <div className="flex items-center space-x-1">
              <Check className="w-4 h-4" />
              <span>Modify orders</span>
            </div>
            <div className="flex items-center space-x-1">
              <Check className="w-4 h-4" />
              <span>Best prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="px-4 py-6">
        <h3 className="text-lg font-semibold mb-4">Choose Your Plan</h3>
        
        <div className="space-y-4">
          {subscriptionPlans.map(plan => (
            <div 
              key={plan.id}
              className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-colors ${
                selectedPlan === plan.id 
                  ? 'border-purple-500' 
                  : plan.popular 
                    ? 'border-purple-200' 
                    : 'border-gray-200'
              } ${plan.popular ? 'relative' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-4">
                  <Badge className="bg-purple-500 text-white">
                    <Crown className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">{plan.name}</h4>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">₹{plan.price}</span>
                    {plan.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">₹{plan.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">per month</span>
                    {plan.discount && (
                      <Badge variant="destructive" className="text-xs">{plan.discount}% OFF</Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Items Included */}
              <div className="mb-4">
                <h5 className="font-medium text-gray-800 mb-2">What's included:</h5>
                <div className="grid grid-cols-2 gap-2">
                  {plan.items.map((item, index) => (
                    <div key={index} className="text-sm text-gray-600">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-500"> - {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mb-4">
                <div className="grid grid-cols-2 gap-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                      <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Frequency Info */}
              <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium text-gray-700">Delivery Schedule</span>
                </div>
                <span className="text-sm text-gray-600 capitalize">{plan.frequency} delivery</span>
              </div>

              <Button 
                className={`w-full h-12 ${
                  plan.popular 
                    ? 'bg-purple-500 hover:bg-purple-600' 
                    : 'bg-brand-500 hover:bg-brand-600'
                }`}
                onClick={() => handleSubscribe(plan.id)}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Subscribe Now
              </Button>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="mt-8 bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Why Subscribe?</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Save Money</h4>
                <p className="text-sm text-gray-600">Get up to 25% discount on regular prices</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Never Run Out</h4>
                <p className="text-sm text-gray-600">Automatic deliveries ensure you never run out of essentials</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Star className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Premium Quality</h4>
                <p className="text-sm text-gray-600">Get the best quality products with guaranteed freshness</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
