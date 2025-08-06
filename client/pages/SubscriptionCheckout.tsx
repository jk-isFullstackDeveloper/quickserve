import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard,
  Calendar,
  Clock,
  RotateCcw,
  Check,
  Plus,
  Edit,
  Shield,
  Crown
} from "lucide-react";

export default function SubscriptionCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = useCart();
  const [selectedAddress, setSelectedAddress] = useState(state.addresses[0]?.id);
  const [selectedPayment, setSelectedPayment] = useState(state.paymentMethods[0]?.id);
  const [deliveryTime, setDeliveryTime] = useState('morning');
  const [startDate, setStartDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [loading, setLoading] = useState(false);

  const plan = location.state?.plan;

  if (!plan) {
    navigate('/subscription');
    return null;
  }

  const deliveryTimes = [
    { id: 'morning', label: 'Morning Delivery', time: '6:00 AM - 9:00 AM', icon: '🌅' },
    { id: 'afternoon', label: 'Afternoon Delivery', time: '12:00 PM - 3:00 PM', icon: '☀️' },
    { id: 'evening', label: 'Evening Delivery', time: '5:00 PM - 8:00 PM', icon: '🌆' }
  ];

  const paymentIcons = {
    upi: '📱',
    card: '💳',
    wallet: '👛',
    cod: '💵'
  };

  const handleSubscribe = async () => {
    const address = state.addresses.find(a => a.id === selectedAddress);
    const payment = state.paymentMethods.find(p => p.id === selectedPayment);
    const selectedTime = deliveryTimes.find(t => t.id === deliveryTime);
    
    if (!address || !payment) return;

    setLoading(true);
    
    // Simulate subscription processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoading(false);
    
    // Navigate to subscription confirmation
    navigate('/subscription-confirmation', {
      state: {
        subscriptionId: 'SUB' + Date.now(),
        plan,
        address,
        payment,
        deliveryTime: selectedTime,
        startDate,
        nextDelivery: new Date(startDate)
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/subscription')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
              <RotateCcw className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Subscribe to Plan</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col min-h-screen">
        <div className="flex-1 px-4 py-4 pb-32 mt-20">
          
          {/* Selected Plan */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">{plan.name}</h3>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>
              {plan.popular && (
                <Badge className="bg-purple-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-bold text-purple-900">₹{plan.price}</span>
                  {plan.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">₹{plan.originalPrice}</span>
                  )}
                  {plan.discount && (
                    <Badge variant="destructive" className="text-xs">{plan.discount}% OFF</Badge>
                  )}
                </div>
                <p className="text-sm text-purple-700">per month</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 text-sm text-purple-600">
                  <Calendar className="w-3 h-3" />
                  <span className="capitalize">{plan.frequency} delivery</span>
                </div>
              </div>
            </div>

            {/* Plan Items */}
            <div className="mt-4">
              <h4 className="font-medium text-gray-800 mb-2">What's included:</h4>
              <div className="grid grid-cols-1 gap-2">
                {plan.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                    <span className="font-medium">{item.name}</span>
                    <span className="text-gray-500">- {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Delivery Schedule */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Delivery Schedule</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Delivery Time
                </label>
                <div className="space-y-3">
                  {deliveryTimes.map(time => (
                    <div 
                      key={time.id}
                      className={`p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                        deliveryTime === time.id 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setDeliveryTime(time.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                            deliveryTime === time.id 
                              ? 'border-purple-500 bg-purple-500' 
                              : 'border-gray-300'
                          }`}>
                            {deliveryTime === time.id && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-lg">{time.icon}</span>
                            <div>
                              <h4 className="font-medium text-gray-900">{time.label}</h4>
                              <p className="text-sm text-gray-500">{time.time}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Delivery Address</h3>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add New
              </Button>
            </div>
            
            <div className="space-y-3">
              {state.addresses.map(address => (
                <div 
                  key={address.id}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                    selectedAddress === address.id 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedAddress(address.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAddress === address.id 
                          ? 'border-purple-500 bg-purple-500' 
                          : 'border-gray-300'
                      }`}>
                        {selectedAddress === address.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="font-medium text-gray-900 capitalize">{address.type}</span>
                          {address.isDefault && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">Default</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{address.address}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="w-8 h-8">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Payment Method</h3>
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <Shield className="w-3 h-3" />
                <span>Auto-pay enabled</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {state.paymentMethods.filter(method => method.type !== 'cod').map(method => (
                <div 
                  key={method.id}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                    selectedPayment === method.id 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPayment(method.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === method.id 
                          ? 'border-purple-500 bg-purple-500' 
                          : 'border-gray-300'
                      }`}>
                        {selectedPayment === method.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{paymentIcons[method.type as keyof typeof paymentIcons]}</span>
                        <div>
                          <h4 className="font-medium text-gray-900">{method.name}</h4>
                          <p className="text-sm text-gray-500">{method.details}</p>
                        </div>
                      </div>
                    </div>
                    {method.isDefault && (
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded">Default</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-3 p-3 bg-blue-50 rounded-xl">
              <p className="text-sm text-blue-700">
                💡 Auto-pay ensures uninterrupted service. You can pause or cancel anytime.
              </p>
            </div>
          </div>

          {/* Subscription Benefits */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Subscription Benefits</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Flexible Management</h4>
                  <p className="text-sm text-gray-600">Skip, pause, or modify deliveries anytime</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <RotateCcw className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Regular Savings</h4>
                  <p className="text-sm text-gray-600">Save up to {plan.discount || 15}% compared to regular orders</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Priority Delivery</h4>
                  <p className="text-sm text-gray-600">Get first priority on delivery slots</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subscribe Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <Button 
            className="w-full h-14 bg-purple-500 hover:bg-purple-600 text-lg"
            onClick={handleSubscribe}
            disabled={loading || !selectedAddress || !selectedPayment}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            ) : (
              <RotateCcw className="w-5 h-5 mr-2" />
            )}
            {loading ? 'Processing...' : `Start Subscription - ₹${plan.price}/month`}
          </Button>
        </div>
      </div>
    </div>
  );
}
