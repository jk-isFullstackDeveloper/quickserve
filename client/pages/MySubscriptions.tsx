import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  RotateCcw,
  Calendar,
  MapPin,
  Clock,
  Play,
  Pause,
  SkipForward,
  Edit,
  Trash2,
  Plus,
  Settings
} from "lucide-react";

// Mock subscription data
const activeSubscriptions = [
  {
    id: 'SUB1001',
    name: 'Daily Fresh Milk',
    description: 'Fresh milk delivered every morning',
    price: 1800,
    frequency: 'monthly',
    status: 'active',
    nextDelivery: '2024-01-15',
    deliveryTime: '6:00 AM - 9:00 AM',
    address: '123 Main Street, Sector 15, Noida',
    items: [
      { name: 'Fresh Milk', quantity: '1L daily' }
    ],
    startDate: '2024-01-01',
    deliveriesCompleted: 12,
    savings: 315
  },
  {
    id: 'SUB1002',
    name: 'Weekly Grocery Box',
    description: 'Essential groceries delivered weekly',
    price: 2500,
    frequency: 'monthly',
    status: 'paused',
    nextDelivery: '2024-01-20',
    deliveryTime: '12:00 PM - 3:00 PM',
    address: '456 Corporate Tower, Cyber City, Gurgaon',
    items: [
      { name: 'Rice', quantity: '5kg' },
      { name: 'Dal', quantity: '2kg' },
      { name: 'Oil', quantity: '1L' },
      { name: 'Vegetables', quantity: 'Weekly mix' }
    ],
    startDate: '2023-12-15',
    deliveriesCompleted: 8,
    savings: 520
  }
];

export default function MySubscriptions() {
  const [subscriptions, setSubscriptions] = useState(activeSubscriptions);
  const [selectedTab, setSelectedTab] = useState<'active' | 'paused' | 'history'>('active');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const handlePauseResume = (id: string) => {
    setSubscriptions(prev => prev.map(sub => 
      sub.id === id 
        ? { ...sub, status: sub.status === 'active' ? 'paused' : 'active' }
        : sub
    ));
  };

  const filteredSubscriptions = subscriptions.filter(sub => {
    if (selectedTab === 'active') return sub.status === 'active';
    if (selectedTab === 'paused') return sub.status === 'paused';
    return sub.status === 'cancelled';
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Link to="/home">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-lg font-semibold text-gray-900">My Subscriptions</h1>
            </div>
            <Link to="/subscription">
              <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                <Plus className="w-4 h-4 mr-1" />
                Add New
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 mt-20">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900">{subscriptions.filter(s => s.status === 'active').length}</h3>
              <p className="text-sm text-gray-600">Active Plans</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-green-600">₹{subscriptions.reduce((sum, s) => sum + s.savings, 0)}</h3>
              <p className="text-sm text-gray-600">Total Saved</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl p-1 shadow-sm border border-gray-200 mb-6">
          <div className="grid grid-cols-3 gap-1">
            {[
              { id: 'active', label: 'Active', count: subscriptions.filter(s => s.status === 'active').length },
              { id: 'paused', label: 'Paused', count: subscriptions.filter(s => s.status === 'paused').length },
              { id: 'history', label: 'History', count: subscriptions.filter(s => s.status === 'cancelled').length }
            ].map(tab => (
              <Button
                key={tab.id}
                variant={selectedTab === tab.id ? "default" : "ghost"}
                className={`h-10 ${selectedTab === tab.id ? 'bg-purple-500' : ''}`}
                onClick={() => setSelectedTab(tab.id as any)}
              >
                {tab.label} ({tab.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Subscriptions List */}
        <div className="space-y-4">
          {filteredSubscriptions.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No {selectedTab} subscriptions
              </h3>
              <p className="text-gray-600 mb-4">
                {selectedTab === 'active' 
                  ? "You don't have any active subscriptions yet."
                  : selectedTab === 'paused'
                    ? "No paused subscriptions."
                    : "No subscription history."}
              </p>
              {selectedTab === 'active' && (
                <Link to="/subscription">
                  <Button className="bg-purple-500 hover:bg-purple-600">
                    <Plus className="w-4 h-4 mr-2" />
                    Start Your First Subscription
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            filteredSubscriptions.map(subscription => (
              <div key={subscription.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
                {/* Subscription Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{subscription.name}</h3>
                      <Badge 
                        variant={subscription.status === 'active' ? 'default' : 'secondary'}
                        className={subscription.status === 'active' ? 'bg-green-500' : 'bg-orange-500'}
                      >
                        {subscription.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm">{subscription.description}</p>
                    <p className="text-sm text-gray-500 mt-1">ID: {subscription.id}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-gray-900">₹{subscription.price}</span>
                    <p className="text-sm text-gray-500">per month</p>
                  </div>
                </div>

                {/* Subscription Details */}
                <div className="grid grid-cols-1 gap-3 mb-4">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <div>
                      <h4 className="font-medium text-gray-900">Next Delivery</h4>
                      <p className="text-sm text-gray-600">{formatDate(subscription.nextDelivery)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <div>
                      <h4 className="font-medium text-gray-900">Delivery Time</h4>
                      <p className="text-sm text-gray-600">{subscription.deliveryTime}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <div>
                      <h4 className="font-medium text-gray-900">Delivery Address</h4>
                      <p className="text-sm text-gray-600">{subscription.address}</p>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Items:</h4>
                  <div className="space-y-1">
                    {subscription.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="font-medium">{item.name}</span>
                        <span className="text-gray-500">- {item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-green-50 rounded-xl">
                  <div className="text-center">
                    <h4 className="text-lg font-bold text-green-700">{subscription.deliveriesCompleted}</h4>
                    <p className="text-sm text-green-600">Deliveries</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-lg font-bold text-green-700">₹{subscription.savings}</h4>
                    <p className="text-sm text-green-600">Saved</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="h-10"
                    onClick={() => handlePauseResume(subscription.id)}
                  >
                    {subscription.status === 'active' ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Resume
                      </>
                    )}
                  </Button>
                  
                  <Button variant="outline" className="h-10">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage
                  </Button>
                </div>

                {subscription.status === 'active' && (
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <Button variant="outline" size="sm" className="text-orange-600 border-orange-200">
                      <SkipForward className="w-3 h-3 mr-2" />
                      Skip Next
                    </Button>
                    <Button variant="outline" size="sm" className="text-blue-600 border-blue-200">
                      <Edit className="w-3 h-3 mr-2" />
                      Modify
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-purple-50 rounded-2xl p-4 border border-purple-200">
          <h3 className="text-purple-800 font-semibold mb-2">Need help managing your subscriptions?</h3>
          <p className="text-sm text-purple-700 mb-3">
            Our support team can help you modify, pause, or cancel any subscription.
          </p>
          <div className="flex space-x-3">
            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700">
              Contact Support
            </Button>
            <Button size="sm" variant="outline" className="border-purple-300 text-purple-700">
              View FAQ
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
