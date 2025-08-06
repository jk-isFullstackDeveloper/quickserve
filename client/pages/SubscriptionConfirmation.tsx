import { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  RotateCcw,
  Calendar,
  MapPin,
  Clock,
  CreditCard,
  Home,
  Settings,
  Share,
  Crown
} from "lucide-react";

export default function SubscriptionConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const subscriptionData = location.state;

  useEffect(() => {
    if (!subscriptionData) {
      navigate('/subscription');
    }
  }, [subscriptionData, navigate]);

  if (!subscriptionData) {
    return null;
  }

  const { plan, address, payment, deliveryTime, startDate, subscriptionId } = subscriptionData;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getNextDeliveries = () => {
    const start = new Date(startDate);
    const deliveries = [];
    
    for (let i = 0; i < 4; i++) {
      const deliveryDate = new Date(start);
      if (plan.frequency === 'daily') {
        deliveryDate.setDate(start.getDate() + i);
      } else if (plan.frequency === 'weekly') {
        deliveryDate.setDate(start.getDate() + (i * 7));
      } else if (plan.frequency === 'monthly') {
        deliveryDate.setMonth(start.getMonth() + i);
      }
      
      deliveries.push(deliveryDate);
    }
    
    return deliveries;
  };

  const nextDeliveries = getNextDeliveries();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-purple-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Subscription Activated!</h1>
          <p className="text-purple-100 mb-4">
            Your {plan.name} subscription is now active and deliveries will start soon.
          </p>
          <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 inline-block">
            <span className="text-sm font-medium">Subscription ID: {subscriptionId}</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Subscription Details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">{plan.name}</h3>
              <p className="text-gray-600">{plan.description}</p>
            </div>
            {plan.popular && (
              <Badge className="bg-purple-500 text-white">
                <Crown className="w-3 h-3 mr-1" />
                Popular
              </Badge>
            )}
          </div>
          
          <div className="bg-purple-50 rounded-xl p-3 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-purple-900">₹{plan.price}</span>
                <span className="text-purple-700 ml-2">per month</span>
                {plan.discount && (
                  <Badge variant="destructive" className="ml-2 text-xs">{plan.discount}% OFF</Badge>
                )}
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 text-sm text-purple-600">
                  <RotateCcw className="w-3 h-3" />
                  <span className="capitalize">{plan.frequency} delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* What's Included */}
          <div>
            <h4 className="font-medium text-gray-800 mb-2">What you'll receive:</h4>
            <div className="space-y-1">
              {plan.items.map((item: any, index: number) => (
                <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                  <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-500">- {item.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next Deliveries */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Upcoming Deliveries</h3>
          
          <div className="space-y-3">
            {nextDeliveries.map((date, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-3 rounded-xl ${
                  index === 0 ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className={`font-medium ${index === 0 ? 'text-green-900' : 'text-gray-900'}`}>
                      {index === 0 ? 'Next Delivery' : `Delivery ${index + 1}`}
                    </h4>
                    <p className={`text-sm ${index === 0 ? 'text-green-700' : 'text-gray-600'}`}>
                      {formatDate(date.toISOString())}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center space-x-1 text-sm ${
                    index === 0 ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    <Clock className="w-3 h-3" />
                    <span>{deliveryTime.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Information */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Delivery Details</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Delivery Address</h4>
                <p className="text-sm text-gray-600">{address.address}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Delivery Time</h4>
                <p className="text-sm text-gray-600">{deliveryTime.label} ({deliveryTime.time})</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <CreditCard className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Payment Method</h4>
                <p className="text-sm text-gray-600">{payment.name} - {payment.details}</p>
                <p className="text-xs text-green-600 mt-1">✓ Auto-pay enabled</p>
              </div>
            </div>
          </div>
        </div>

        {/* Management Options */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Manage Your Subscription</h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-xl">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-blue-900">Full Control</h4>
                <p className="text-sm text-blue-700">Skip, pause, modify, or cancel anytime</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-12">
                Skip Next Delivery
              </Button>
              <Button variant="outline" className="h-12">
                Pause Subscription
              </Button>
            </div>
            
            <Link to="/my-subscriptions">
              <Button className="w-full h-12 bg-purple-500 hover:bg-purple-600">
                <Settings className="w-4 h-4 mr-2" />
                Manage Subscription
              </Button>
            </Link>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12">
              <Share className="w-4 h-4 mr-2" />
              Share Plan
            </Button>
            <Button variant="outline" className="h-12">
              View Receipt
            </Button>
          </div>
          
          <Link to="/home">
            <Button className="w-full h-12 bg-brand-500 hover:bg-brand-600">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Support Section */}
        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-200">
          <h3 className="text-purple-800 font-semibold mb-2">Questions about your subscription?</h3>
          <p className="text-sm text-purple-700 mb-3">
            Our support team is here to help with any questions or changes you need.
          </p>
          <div className="flex space-x-3">
            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700">
              Call Support
            </Button>
            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700">
              Live Chat
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
