import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { 
  CheckCircle, 
  Package, 
  Truck, 
  MapPin,
  Clock,
  Phone,
  Home,
  Share,
  Download
} from "lucide-react";

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [currentStatus, setCurrentStatus] = useState('placed');
  
  const orderData = location.state;

  useEffect(() => {
    if (!orderData) {
      navigate('/home');
      return;
    }
    
    // Clear cart on successful order
    clearCart();
    
    // Simulate order status updates
    const statusUpdates = [
      { status: 'placed', delay: 0 },
      { status: 'confirmed', delay: 30000 }, // 30 seconds
      { status: 'preparing', delay: 60000 }, // 1 minute
      { status: 'out_for_delivery', delay: 120000 }, // 2 minutes
    ];
    
    statusUpdates.forEach(({ status, delay }) => {
      setTimeout(() => {
        setCurrentStatus(status);
      }, delay);
    });
  }, [orderData, navigate, clearCart]);

  if (!orderData) {
    return null;
  }

  const statusSteps = [
    { id: 'placed', label: 'Order Placed', icon: CheckCircle, time: new Date().toLocaleTimeString() },
    { id: 'confirmed', label: 'Confirmed', icon: Package, time: null },
    { id: 'preparing', label: 'Preparing', icon: Package, time: null },
    { id: 'out_for_delivery', label: 'Out for Delivery', icon: Truck, time: null },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle, time: null }
  ];

  const currentStepIndex = statusSteps.findIndex(step => step.id === currentStatus);

  const getStatusColor = (stepIndex: number) => {
    if (stepIndex <= currentStepIndex) return 'text-green-600 bg-green-100';
    return 'text-gray-400 bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-8">
        <div className="text-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-green-100 mb-4">
            Thank you for your order. We'll deliver it fresh to your doorstep.
          </p>
          <div className="bg-white bg-opacity-20 rounded-xl px-4 py-2 inline-block">
            <span className="text-sm font-medium">Order ID: {orderData.orderId}</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Order Status */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Order Status</h3>
            <Badge className="bg-green-100 text-green-700">
              {statusSteps[currentStepIndex]?.label}
            </Badge>
          </div>
          
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.id} className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium ${isCompleted ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.label}
                    </h4>
                    {step.time && (
                      <p className="text-sm text-gray-500">{step.time}</p>
                    )}
                    {isCurrent && currentStatus !== 'placed' && (
                      <p className="text-sm text-green-600">In progress...</p>
                    )}
                  </div>
                  {isCompleted && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Delivery Information</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Delivery Address</h4>
                <p className="text-sm text-gray-600">{orderData.address.address}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Estimated Delivery</h4>
                <p className="text-sm text-gray-600">
                  {new Date(orderData.estimatedDelivery).toLocaleTimeString()} (25-30 mins)
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Contact Number</h4>
                <p className="text-sm text-gray-600">{orderData.address.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
          
          <div className="space-y-3">
            {orderData.items.map((item: any) => (
              <div key={item.id} className="flex items-center space-x-3">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  {item.restaurantName && (
                    <p className="text-xs text-gray-400">from {item.restaurantName}</p>
                  )}
                </div>
                <span className="font-medium text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 mt-4 pt-3">
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total Paid</span>
              <span>₹{orderData.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Payment Method</h3>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h4 className="font-medium text-gray-900">{orderData.payment.name}</h4>
              <p className="text-sm text-gray-600">{orderData.payment.details}</p>
            </div>
            <Badge className="bg-green-100 text-green-700 ml-auto">Paid</Badge>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12">
              <Share className="w-4 h-4 mr-2" />
              Share Order
            </Button>
            <Button variant="outline" className="h-12">
              <Download className="w-4 h-4 mr-2" />
              Download Receipt
            </Button>
          </div>
          
          <Link to="/home">
            <Button className="w-full h-12 bg-brand-500 hover:bg-brand-600">
              <Home className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <h3 className="text-blue-800 font-semibold mb-2">Need Help?</h3>
          <p className="text-sm text-blue-700 mb-3">
            Having issues with your order? Our support team is here to help!
          </p>
          <div className="flex space-x-3">
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
              Call Support
            </Button>
            <Button size="sm" variant="outline" className="border-blue-300 text-blue-700">
              Chat with Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
