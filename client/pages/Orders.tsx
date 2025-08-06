import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Phone,
  RotateCcw,
  Star,
  Filter
} from "lucide-react";

// Mock orders data
const ordersData = [
  {
    id: "ORD12345",
    date: "2024-01-12",
    status: "delivered",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 299 },
      { name: "Garlic Bread", quantity: 2, price: 149 }
    ],
    total: 597,
    serviceType: "food",
    restaurant: "Pizza Palace",
    deliveryAddress: "123 Main Street, Sector 15, Noida",
    deliveredAt: "2024-01-12T19:30:00",
    rating: 4.5
  },
  {
    id: "ORD12346", 
    date: "2024-01-10",
    status: "out_for_delivery",
    items: [
      { name: "Fresh Milk", quantity: 2, price: 65 },
      { name: "Brown Bread", quantity: 1, price: 45 },
      { name: "Bananas", quantity: 1, price: 60 }
    ],
    total: 235,
    serviceType: "grocery",
    deliveryAddress: "456 Corporate Tower, Cyber City, Gurgaon",
    estimatedDelivery: "2024-01-10T18:45:00"
  },
  {
    id: "ORD12347",
    date: "2024-01-08", 
    status: "delivered",
    items: [
      { name: "Fresh Tomatoes", quantity: 1, price: 45 },
      { name: "Organic Carrots", quantity: 1, price: 60 },
      { name: "Fresh Spinach", quantity: 2, price: 25 }
    ],
    total: 155,
    serviceType: "vegetables",
    deliveryAddress: "123 Main Street, Sector 15, Noida",
    deliveredAt: "2024-01-08T10:15:00",
    rating: 4.8
  },
  {
    id: "ORD12348",
    date: "2024-01-05",
    status: "cancelled",
    items: [
      { name: "Butter Chicken", quantity: 1, price: 349 },
      { name: "Biryani", quantity: 1, price: 299 }
    ],
    total: 648,
    serviceType: "food",
    restaurant: "Spice Garden",
    deliveryAddress: "123 Main Street, Sector 15, Noida",
    cancelledAt: "2024-01-05T14:20:00",
    cancelReason: "Restaurant unavailable"
  }
];

const statusConfig = {
  placed: { icon: Clock, color: "bg-blue-100 text-blue-700", label: "Order Placed" },
  confirmed: { icon: CheckCircle, color: "bg-green-100 text-green-700", label: "Confirmed" },
  preparing: { icon: Package, color: "bg-orange-100 text-orange-700", label: "Preparing" },
  out_for_delivery: { icon: Truck, color: "bg-purple-100 text-purple-700", label: "Out for Delivery" },
  delivered: { icon: CheckCircle, color: "bg-green-100 text-green-700", label: "Delivered" },
  cancelled: { icon: XCircle, color: "bg-red-100 text-red-700", label: "Cancelled" }
};

const serviceColors = {
  food: "bg-orange-100 text-orange-700",
  grocery: "bg-green-100 text-green-700", 
  vegetables: "bg-emerald-100 text-emerald-700",
  pickup: "bg-blue-100 text-blue-700"
};

export default function Orders() {
  const [selectedTab, setSelectedTab] = useState<'all' | 'active' | 'delivered' | 'cancelled'>('all');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const filteredOrders = ordersData.filter(order => {
    if (selectedTab === 'all') return true;
    if (selectedTab === 'active') return ['placed', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.status);
    if (selectedTab === 'delivered') return order.status === 'delivered';
    if (selectedTab === 'cancelled') return order.status === 'cancelled';
    return true;
  });

  const orderDetail = ordersData.find(order => order.id === selectedOrder);

  if (orderDetail) {
    const statusInfo = statusConfig[orderDetail.status as keyof typeof statusConfig];
    const StatusIcon = statusInfo.icon;

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 py-4">
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setSelectedOrder(null)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold text-gray-900">Order Details</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-4 mt-20">
          {/* Order Status */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{orderDetail.id}</h2>
                <p className="text-gray-600">Placed on {new Date(orderDetail.date).toLocaleDateString()}</p>
              </div>
              <Badge className={`${statusInfo.color}`}>
                <StatusIcon className="w-3 h-3 mr-1" />
                {statusInfo.label}
              </Badge>
            </div>

            {orderDetail.status === 'delivered' && orderDetail.deliveredAt && (
              <div className="bg-green-50 p-3 rounded-xl mb-4">
                <p className="text-green-700 font-medium">✅ Delivered successfully</p>
                <p className="text-green-600 text-sm">on {new Date(orderDetail.deliveredAt).toLocaleString()}</p>
              </div>
            )}

            {orderDetail.status === 'cancelled' && orderDetail.cancelReason && (
              <div className="bg-red-50 p-3 rounded-xl mb-4">
                <p className="text-red-700 font-medium">❌ Order Cancelled</p>
                <p className="text-red-600 text-sm">Reason: {orderDetail.cancelReason}</p>
              </div>
            )}

            {orderDetail.status === 'out_for_delivery' && orderDetail.estimatedDelivery && (
              <div className="bg-purple-50 p-3 rounded-xl mb-4">
                <p className="text-purple-700 font-medium">🚚 Out for delivery</p>
                <p className="text-purple-600 text-sm">ETA: {new Date(orderDetail.estimatedDelivery).toLocaleTimeString()}</p>
              </div>
            )}
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
            <div className="space-y-3">
              {orderDetail.items.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-medium text-gray-900">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-3 mt-3">
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>₹{orderDetail.total}</span>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Delivery Information</h3>
            <div className="flex items-start space-x-3 mb-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900">Delivery Address</h4>
                <p className="text-sm text-gray-600">{orderDetail.deliveryAddress}</p>
              </div>
            </div>
            {orderDetail.restaurant && (
              <div className="flex items-start space-x-3">
                <Package className="w-5 h-5 text-orange-500 mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Restaurant</h4>
                  <p className="text-sm text-gray-600">{orderDetail.restaurant}</p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {orderDetail.status === 'delivered' && !orderDetail.rating && (
              <Button className="w-full h-12 bg-brand-500 hover:bg-brand-600">
                <Star className="w-4 h-4 mr-2" />
                Rate Your Order
              </Button>
            )}

            {orderDetail.status === 'delivered' && (
              <Button variant="outline" className="w-full h-12">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reorder Items
              </Button>
            )}

            {['placed', 'confirmed'].includes(orderDetail.status) && (
              <Button variant="outline" className="w-full h-12 text-red-600 border-red-200">
                <XCircle className="w-4 h-4 mr-2" />
                Cancel Order
              </Button>
            )}

            <Button variant="outline" className="w-full h-12">
              <Phone className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-900">My Orders</h1>
            <Button variant="ghost" size="icon">
              <Filter className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 mt-20">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl p-1 shadow-sm border border-gray-200 mb-6">
          <div className="grid grid-cols-4 gap-1">
            {[
              { id: 'all', label: 'All', count: ordersData.length },
              { id: 'active', label: 'Active', count: ordersData.filter(o => ['placed', 'confirmed', 'preparing', 'out_for_delivery'].includes(o.status)).length },
              { id: 'delivered', label: 'Delivered', count: ordersData.filter(o => o.status === 'delivered').length },
              { id: 'cancelled', label: 'Cancelled', count: ordersData.filter(o => o.status === 'cancelled').length }
            ].map(tab => (
              <Button
                key={tab.id}
                variant={selectedTab === tab.id ? "default" : "ghost"}
                className={`h-10 text-xs ${selectedTab === tab.id ? 'bg-brand-500' : ''}`}
                onClick={() => setSelectedTab(tab.id as any)}
              >
                {tab.label} ({tab.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600 mb-4">You haven't placed any orders yet.</p>
              <Link to="/home">
                <Button className="bg-brand-500 hover:bg-brand-600">
                  Start Shopping
                </Button>
              </Link>
            </div>
          ) : (
            filteredOrders.map(order => {
              const statusInfo = statusConfig[order.status as keyof typeof statusConfig];
              const StatusIcon = statusInfo.icon;
              
              return (
                <div 
                  key={order.id} 
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => setSelectedOrder(order.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{order.id}</h3>
                      <p className="text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${statusInfo.color} text-xs mb-1`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                      <Badge className={`${serviceColors[order.serviceType as keyof typeof serviceColors]} text-xs`}>
                        {order.serviceType}
                      </Badge>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-sm text-gray-600">
                      {order.items.length} items • {order.restaurant || 'QuickServe'}
                    </p>
                    <p className="text-lg font-bold text-gray-900">₹{order.total}</p>
                  </div>

                  {order.rating && (
                    <div className="flex items-center space-x-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">Rated {order.rating}/5</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500">
                      {order.deliveryAddress.split(',')[0]}...
                    </p>
                    <div className="flex space-x-2">
                      {order.status === 'delivered' && (
                        <Button size="sm" variant="outline" className="text-xs">
                          <RotateCcw className="w-3 h-3 mr-1" />
                          Reorder
                        </Button>
                      )}
                      {['placed', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.status) && (
                        <Button size="sm" className="bg-brand-500 hover:bg-brand-600 text-xs">
                          <Truck className="w-3 h-3 mr-1" />
                          Track
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
