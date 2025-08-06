import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard,
  Smartphone,
  Wallet,
  DollarSign,
  Check,
  Plus,
  Edit,
  Shield
} from "lucide-react";
import { Address, PaymentMethod } from "@shared/types";

export default function Checkout() {
  const { state, setDeliveryAddress, setPaymentMethod } = useCart();
  const [selectedAddress, setSelectedAddress] = useState(state.deliveryAddress?.id || state.addresses[0]?.id);
  const [selectedPayment, setSelectedPayment] = useState(state.paymentMethod?.id || state.paymentMethods[0]?.id);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const deliveryFee = 30;
  const tax = Math.round(state.totalAmount * 0.05);
  const discount = 0; // Could be calculated based on offers
  const finalAmount = state.totalAmount + deliveryFee + tax - discount;

  const paymentIcons = {
    upi: <Smartphone className="w-5 h-5" />,
    card: <CreditCard className="w-5 h-5" />,
    wallet: <Wallet className="w-5 h-5" />,
    cod: <DollarSign className="w-5 h-5" />
  };

  const handlePlaceOrder = async () => {
    const address = state.addresses.find(a => a.id === selectedAddress);
    const payment = state.paymentMethods.find(p => p.id === selectedPayment);
    
    if (!address || !payment) return;

    setDeliveryAddress(address);
    setPaymentMethod(payment);
    
    setLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoading(false);
    
    // Navigate to order confirmation
    navigate('/order-confirmation', {
      state: {
        orderId: 'ORD' + Date.now(),
        items: state.items,
        address,
        payment,
        totalAmount: finalAmount,
        estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000) // 30 minutes from now
      }
    });
  };

  if (state.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/cart')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold text-gray-900">Checkout</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col min-h-screen">
        <div className="flex-1 px-4 py-4 pb-32 mt-20">
          
          {/* Order Summary */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
            <div className="space-y-2">
              {state.items.slice(0, 2).map(item => (
                <div key={item.id} className="flex items-center space-x-3">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-10 h-10 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium">₹{item.price * item.quantity}</span>
                </div>
              ))}
              {state.items.length > 2 && (
                <p className="text-sm text-gray-500">+{state.items.length - 2} more items</p>
              )}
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
                      ? 'border-brand-500 bg-brand-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedAddress(address.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAddress === address.id 
                          ? 'border-brand-500 bg-brand-500' 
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
                        {address.landmark && (
                          <p className="text-xs text-gray-500">Near {address.landmark}</p>
                        )}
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
                <span>Secured</span>
              </div>
            </div>
            
            <div className="space-y-3">
              {state.paymentMethods.map(method => (
                <div 
                  key={method.id}
                  className={`p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                    selectedPayment === method.id 
                      ? 'border-brand-500 bg-brand-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPayment(method.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === method.id 
                          ? 'border-brand-500 bg-brand-500' 
                          : 'border-gray-300'
                      }`}>
                        {selectedPayment === method.id && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {paymentIcons[method.type]}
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
          </div>

          {/* Bill Details */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">Bill Details</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({state.totalItems} items)</span>
                <span>₹{state.totalAmount}</span>
              </div>
              
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              
              <div className="flex justify-between text-gray-600">
                <span>Tax & Service Fee</span>
                <span>₹{tax}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{finalAmount}</span>
                </div>
              </div>
              
              <div className="bg-green-50 p-3 rounded-xl">
                <p className="text-sm text-green-700">
                  💰 You saved ₹{Math.max(0, discount)} on this order!
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Time */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Estimated Delivery</h3>
                <p className="text-sm text-gray-600">25-30 minutes from order confirmation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Place Order Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <Button 
            className="w-full h-14 bg-brand-500 hover:bg-brand-600 text-lg"
            onClick={handlePlaceOrder}
            disabled={loading || !selectedAddress || !selectedPayment}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            ) : (
              <CreditCard className="w-5 h-5 mr-2" />
            )}
            {loading ? 'Processing...' : `Place Order - ₹${finalAmount}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
