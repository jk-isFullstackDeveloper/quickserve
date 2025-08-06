import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User,
  ChevronDown,
  Package,
  RotateCcw,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Star,
  Gift,
  Shield,
  Phone,
  Clock,
  CheckCircle,
  Truck,
  XCircle
} from "lucide-react";

// Mock user data
const userData = {
  name: "Jitendra Kumar",
  email: "jitendra@example.com",
  phone: "+91 9876543210",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&face=center",
  memberSince: "December 2023",
  totalOrders: 24,
  totalSaved: 850,
  loyaltyPoints: 1250
};

const recentOrders = [
  {
    id: "ORD001",
    date: "2024-01-12",
    status: "delivered",
    items: 3,
    total: 450,
    service: "Food"
  },
  {
    id: "ORD002", 
    date: "2024-01-10",
    status: "out_for_delivery",
    items: 8,
    total: 680,
    service: "Grocery"
  },
  {
    id: "ORD003",
    date: "2024-01-08",
    status: "delivered",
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

const quickActions = [
  { icon: Package, label: "Order History", href: "/orders", count: userData.totalOrders },
  { icon: RotateCcw, label: "My Subscriptions", href: "/my-subscriptions", count: activeSubscriptions.length },
  { icon: MapPin, label: "Addresses", href: "/addresses", count: 2 },
  { icon: CreditCard, label: "Payment Methods", href: "/payment-methods", count: 3 },
  { icon: Bell, label: "Notifications", href: "/notifications", hasNew: true },
  { icon: Gift, label: "Rewards", href: "/rewards", points: userData.loyaltyPoints }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered': return 'bg-green-100 text-green-700';
    case 'out_for_delivery': return 'bg-purple-100 text-purple-700';
    case 'active': return 'bg-green-100 text-green-700';
    case 'paused': return 'bg-orange-100 text-orange-700';
    case 'cancelled': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'delivered': return CheckCircle;
    case 'out_for_delivery': return Truck;
    case 'cancelled': return XCircle;
    default: return Clock;
  }
};

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      {/* User Icon Button */}
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <User className="w-5 h-5" />
        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-500 rounded-full"></div>
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-lg border border-gray-200 z-50 max-h-[80vh] overflow-y-auto scrollbar-custom">
          {/* User Profile Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <img 
                src={userData.avatar} 
                alt={userData.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{userData.name}</h3>
                <p className="text-sm text-gray-600">{userData.email}</p>
              </div>
              <Link to="/profile">
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                  <Settings className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <h4 className="text-lg font-bold text-gray-900">{userData.totalOrders}</h4>
                <p className="text-xs text-gray-600">Orders</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-green-600">₹{userData.totalSaved}</h4>
                <p className="text-xs text-gray-600">Saved</p>
              </div>
              <div>
                <h4 className="text-lg font-bold text-brand-600">{userData.loyaltyPoints}</h4>
                <p className="text-xs text-gray-600">Points</p>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Recent Orders</h4>
              <Link to="/orders" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" size="sm" className="text-xs text-brand-600">
                  View All
                </Button>
              </Link>
            </div>

            <div className="space-y-2">
              {recentOrders.slice(0, 2).map(order => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <div key={order.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <StatusIcon className="w-4 h-4 text-gray-500" />
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">{order.id}</h5>
                        <p className="text-xs text-gray-600">{order.items} items • {order.service}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`text-xs ${getStatusColor(order.status)}`}>
                        {order.status.replace('_', ' ')}
                      </Badge>
                      <p className="text-xs font-medium text-gray-900">₹{order.total}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Subscriptions */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">Subscriptions</h4>
              <Link to="/my-subscriptions" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" size="sm" className="text-xs text-brand-600">
                  Manage
                </Button>
              </Link>
            </div>

            {activeSubscriptions.length > 0 ? (
              <div className="space-y-2">
                {activeSubscriptions.slice(0, 2).map(sub => (
                  <div key={sub.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <RotateCcw className="w-4 h-4 text-purple-500" />
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">{sub.name}</h5>
                        <p className="text-xs text-gray-600">Next: {new Date(sub.nextDelivery).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`text-xs ${getStatusColor(sub.status)}`}>
                        {sub.status}
                      </Badge>
                      <p className="text-xs font-medium text-gray-900">₹{sub.monthly}/mo</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-3">
                <RotateCcw className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-xs text-gray-600 mb-2">No active subscriptions</p>
                <Link to="/subscription" onClick={() => setIsOpen(false)}>
                  <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-xs">
                    Explore Plans
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="p-4 border-b border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Link key={index} to={action.href} onClick={() => setIsOpen(false)}>
                    <div className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded-lg transition-colors">
                      <Icon className="w-4 h-4 text-gray-500" />
                      <div className="flex-1">
                        <span className="text-sm text-gray-900">{action.label}</span>
                        {action.count && (
                          <Badge variant="secondary" className="text-xs ml-1">
                            {action.count}
                          </Badge>
                        )}
                        {action.points && (
                          <Badge className="bg-brand-100 text-brand-700 text-xs ml-1">
                            {action.points} pts
                          </Badge>
                        )}
                        {action.hasNew && (
                          <div className="w-2 h-2 bg-red-500 rounded-full inline-block ml-1"></div>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Support & Settings */}
          <div className="p-4 border-b border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Support & Settings</h4>
            <div className="space-y-1">
              <Link to="/help" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                  <HelpCircle className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-900">Help & FAQ</span>
                </div>
              </Link>
              <Link to="/support" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-900">Contact Support</span>
                </div>
              </Link>
              <Link to="/privacy" onClick={() => setIsOpen(false)}>
                <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                  <Shield className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-900">Privacy & Security</span>
                </div>
              </Link>
            </div>
          </div>

          {/* Logout */}
          <div className="p-4">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => {
                setIsOpen(false);
                // Handle logout logic
                window.location.href = '/auth';
              }}
            >
              <LogOut className="w-4 h-4 mr-3" />
              Sign Out
            </Button>
          </div>

          {/* App Version */}
          <div className="px-4 pb-4 text-center">
            <p className="text-xs text-gray-500">QuickServe v1.0.0</p>
          </div>
        </div>
      )}
    </div>
  );
}
