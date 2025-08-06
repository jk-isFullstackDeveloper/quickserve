import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User,
  MapPin,
  CreditCard,
  Bell,
  Package,
  RotateCcw,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Star,
  Shield,
  Gift,
  Phone
} from "lucide-react";

// Mock user data
const userData = {
  name: "Jitendra Kumar",
  email: "jitendra@example.com",
  phone: "+91 9876543210",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&face=center",
  memberSince: "December 2023",
  totalOrders: 24,
  totalSaved: 850,
  loyaltyPoints: 1250
};

const recentOrders = [
  {
    id: "ORD001",
    date: "2024-01-10",
    status: "delivered",
    items: 3,
    total: 450,
    service: "Food"
  },
  {
    id: "ORD002", 
    date: "2024-01-08",
    status: "delivered",
    items: 8,
    total: 680,
    service: "Grocery"
  },
  {
    id: "ORD003",
    date: "2024-01-05",
    status: "cancelled",
    items: 2,
    total: 150,
    service: "Vegetables"
  }
];

const activeSubscriptions = [
  {
    id: "SUB001",
    name: "Daily Fresh Milk",
    status: "active",
    nextDelivery: "2024-01-15",
    monthly: 1800
  },
  {
    id: "SUB002",
    name: "Weekly Grocery Box",
    status: "paused",
    nextDelivery: "2024-01-20",
    monthly: 2500
  }
];

const menuSections = [
  {
    title: "Account",
    items: [
      { icon: MapPin, label: "Manage Addresses", href: "/addresses", count: 2 },
      { icon: CreditCard, label: "Payment Methods", href: "/payment-methods", count: 3 },
      { icon: Bell, label: "Notifications", href: "/notifications", hasNew: true },
      { icon: Shield, label: "Privacy & Security", href: "/privacy" }
    ]
  },
  {
    title: "Orders & Services",
    items: [
      { icon: Package, label: "Order History", href: "/orders", count: userData.totalOrders },
      { icon: RotateCcw, label: "My Subscriptions", href: "/my-subscriptions", count: activeSubscriptions.length },
      { icon: Star, label: "Reviews & Ratings", href: "/reviews" },
      { icon: Gift, label: "Referrals & Rewards", href: "/referrals", points: userData.loyaltyPoints }
    ]
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help & FAQ", href: "/help" },
      { icon: Phone, label: "Contact Support", href: "/support" },
      { icon: Settings, label: "App Settings", href: "/settings" }
    ]
  }
];

export default function Profile() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'active': return 'bg-green-100 text-green-700';
      case 'paused': return 'bg-orange-100 text-orange-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-900">Profile</h1>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 mt-20">
        {/* User Info */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src={userData.avatar} 
              alt={userData.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{userData.name}</h2>
              <p className="text-gray-600">{userData.email}</p>
              <p className="text-sm text-gray-500">Member since {userData.memberSince}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-900">{userData.totalOrders}</h3>
              <p className="text-sm text-gray-600">Orders</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-green-600">₹{userData.totalSaved}</h3>
              <p className="text-sm text-gray-600">Saved</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold text-brand-600">{userData.loyaltyPoints}</h3>
              <p className="text-sm text-gray-600">Points</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Orders</h3>
            <Link to="/orders">
              <Button variant="ghost" size="sm" className="text-brand-600">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {recentOrders.slice(0, 3).map(order => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center">
                    <Package className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{order.id}</h4>
                    <p className="text-sm text-gray-600">{order.items} items • {order.service}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                    {order.status}
                  </Badge>
                  <p className="text-sm font-medium text-gray-900 mt-1">₹{order.total}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Subscriptions */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Active Subscriptions</h3>
            <Link to="/my-subscriptions">
              <Button variant="ghost" size="sm" className="text-brand-600">
                Manage
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {activeSubscriptions.length > 0 ? (
            <div className="space-y-3">
              {activeSubscriptions.map(sub => (
                <div key={sub.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                      <RotateCcw className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{sub.name}</h4>
                      <p className="text-sm text-gray-600">Next: {new Date(sub.nextDelivery).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`text-xs ${getStatusColor(sub.status)}`}>
                      {sub.status}
                    </Badge>
                    <p className="text-sm font-medium text-gray-900 mt-1">₹{sub.monthly}/mo</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <RotateCcw className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-3">No active subscriptions</p>
              <Link to="/subscription">
                <Button className="bg-purple-500 hover:bg-purple-600">
                  Explore Plans
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, index) => (
          <div key={index} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">{section.title}</h3>
            <div className="space-y-1">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                return (
                  <Link key={itemIndex} to={item.href}>
                    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5 text-gray-500" />
                        <span className="text-gray-900">{item.label}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {item.count && (
                          <Badge variant="secondary" className="text-xs">
                            {item.count}
                          </Badge>
                        )}
                        {item.points && (
                          <Badge className="bg-brand-100 text-brand-700 text-xs">
                            {item.points} pts
                          </Badge>
                        )}
                        {item.hasNew && (
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 h-12"
            onClick={() => setShowLogoutConfirm(true)}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </Button>
        </div>

        {/* App Info */}
        <div className="text-center text-gray-500 text-sm mb-4">
          <p>QuickServe v1.0.0</p>
          <p>© 2024 QuickServe. All rights reserved.</p>
        </div>
      </div>

      {/* Logout Confirmation */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Out?</h3>
            <p className="text-gray-600 mb-4">Are you sure you want to sign out of your account?</p>
            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setShowLogoutConfirm(false)}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-red-500 hover:bg-red-600"
                onClick={() => {
                  // Handle logout logic here
                  window.location.href = '/auth';
                }}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
