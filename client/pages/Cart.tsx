import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag,
  MapPin,
  CreditCard
} from "lucide-react";

export default function Cart() {
  const { state, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const deliveryFee = 30;
  const tax = Math.round(state.totalAmount * 0.05); // 5% tax
  const finalAmount = state.totalAmount + deliveryFee + tax;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 py-4">
            <div className="flex items-center space-x-3">
              <Link to="/home">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">Cart</h1>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center mt-20">
          <div className="w-24 h-24 bg-gray-200 rounded-2xl flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8 max-w-sm leading-relaxed">
            Looks like you haven't added anything to your cart yet. Start shopping!
          </p>
          
          <Link to="/home">
            <Button className="bg-brand-500 hover:bg-brand-600 px-8">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const groupedItems = state.items.reduce((groups, item) => {
    const key = item.serviceType;
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {} as Record<string, typeof state.items>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-gray-900">Cart ({state.totalItems} items)</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col min-h-screen">
        <div className="flex-1 px-4 py-4 pb-32 mt-20">
          {/* Delivery Address */}
          {state.deliveryAddress && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-brand-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Delivering to</h3>
                    <p className="text-sm text-gray-600 mt-1">{state.deliveryAddress.address}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => navigate('/checkout')}>
                  Change
                </Button>
              </div>
            </div>
          )}

          {/* Cart Items by Service */}
          {Object.entries(groupedItems).map(([serviceType, items]) => (
            <div key={serviceType} className="mb-6">
              <h3 className="text-lg font-semibold mb-3 capitalize">{serviceType} Orders</h3>
              
              {items.map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-3">
                  <div className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                      {item.restaurantName && (
                        <p className="text-sm text-gray-500 mb-1">from {item.restaurantName}</p>
                      )}
                      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">₹{item.price * item.quantity}</span>
                        
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="icon" 
                              variant="outline"
                              className="w-8 h-8"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                            <Button 
                              size="icon" 
                              variant="outline"
                              className="w-8 h-8"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          
                          <Button 
                            size="icon" 
                            variant="ghost"
                            className="w-8 h-8 text-red-500 hover:text-red-700"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* Bill Summary */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3">Bill Summary</h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{state.totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax & Fees</span>
                <span>₹{tax}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>₹{finalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <Button 
            className="w-full h-14 bg-brand-500 hover:bg-brand-600 text-lg"
            onClick={() => navigate('/checkout')}
          >
            <CreditCard className="w-5 h-5 mr-2" />
            Proceed to Checkout - ₹{finalAmount}
          </Button>
        </div>
      </div>
    </div>
  );
}
