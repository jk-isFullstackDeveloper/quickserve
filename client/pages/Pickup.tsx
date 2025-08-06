import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  Clock,
  Truck,
  Plus
} from "lucide-react";

interface PickupForm {
  pickupAddress: string;
  deliveryAddress: string;
  packageDescription: string;
  packageWeight: string;
  packageValue: string;
  urgency: 'standard' | 'express' | 'same_day';
}

export default function Pickup() {
  const [step, setStep] = useState<'form' | 'confirmation'>('form');
  const [form, setForm] = useState<PickupForm>({
    pickupAddress: '',
    deliveryAddress: '',
    packageDescription: '',
    packageWeight: '0-1kg',
    packageValue: '',
    urgency: 'standard'
  });
  const navigate = useNavigate();

  const urgencyOptions = [
    {
      id: 'standard',
      name: 'Standard',
      time: '4-6 hours',
      price: 80,
      description: 'Regular delivery within the city'
    },
    {
      id: 'express',
      name: 'Express',
      time: '2-3 hours',
      price: 150,
      description: 'Faster delivery for urgent packages'
    },
    {
      id: 'same_day',
      name: 'Same Day',
      time: '1-2 hours',
      price: 250,
      description: 'Immediate pickup and delivery'
    }
  ];

  const weightOptions = ['0-1kg', '1-5kg', '5-10kg', '10-20kg', '20kg+'];

  const selectedOption = urgencyOptions.find(opt => opt.id === form.urgency)!;

  const handleSubmit = () => {
    if (!form.pickupAddress || !form.deliveryAddress || !form.packageDescription) {
      return;
    }
    setStep('confirmation');
  };

  const handleBookPickup = () => {
    // Simulate booking
    navigate('/pickup-tracking', { 
      state: { 
        pickupId: 'PKP' + Date.now(),
        ...form,
        price: selectedOption.price
      }
    });
  };

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 py-4">
            <div className="flex items-center space-x-3">
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => setStep('form')}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-lg font-semibold text-gray-900">Confirm Pickup</h1>
            </div>
          </div>
        </div>

        <div className="px-4 py-6 space-y-6 mt-20">
          {/* Pickup Details */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Pickup Details</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Pickup Address</span>
                </div>
                <p className="text-gray-600 pl-6">{form.pickupAddress}</p>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">Delivery Address</span>
                </div>
                <p className="text-gray-600 pl-6">{form.deliveryAddress}</p>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Package className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700">Package Details</span>
                </div>
                <p className="text-gray-600 pl-6">{form.packageDescription}</p>
                <p className="text-sm text-gray-500 pl-6">Weight: {form.packageWeight}</p>
                {form.packageValue && (
                  <p className="text-sm text-gray-500 pl-6">Value: ₹{form.packageValue}</p>
                )}
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Service Details</h3>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <div>
                <h4 className="font-medium text-blue-900">{selectedOption.name} Delivery</h4>
                <p className="text-sm text-blue-700">{selectedOption.description}</p>
                <div className="flex items-center space-x-1 text-sm text-blue-600 mt-1">
                  <Clock className="w-3 h-3" />
                  <span>ETA: {selectedOption.time}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-blue-900">₹{selectedOption.price}</span>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-gray-900">Total Amount</span>
              <span className="text-xl font-bold text-gray-900">₹{selectedOption.price}</span>
            </div>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <Button 
            className="w-full h-14 bg-blue-500 hover:bg-blue-600 text-lg"
            onClick={handleBookPickup}
          >
            <Truck className="w-5 h-5 mr-2" />
            Book Pickup - ₹{selectedOption.price}
          </Button>
        </div>
      </div>
    );
  }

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
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
              <Truck className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Pickup Service</h1>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6 pb-32 mt-20">
        {/* Service Info */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <h3 className="text-blue-800 font-semibold mb-2">🚚 Hyperlocal Delivery</h3>
          <p className="text-sm text-blue-700">
            Send packages anywhere in the city with real-time tracking and secure delivery
          </p>
        </div>

        {/* Addresses */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Addresses</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1 text-blue-500" />
                Pickup Address
              </label>
              <Textarea
                placeholder="Enter complete pickup address with landmarks"
                value={form.pickupAddress}
                onChange={(e) => setForm({...form, pickupAddress: e.target.value})}
                className="min-h-[80px] border-2 border-gray-200 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4 inline mr-1 text-green-500" />
                Delivery Address
              </label>
              <Textarea
                placeholder="Enter complete delivery address with landmarks"
                value={form.deliveryAddress}
                onChange={(e) => setForm({...form, deliveryAddress: e.target.value})}
                className="min-h-[80px] border-2 border-gray-200 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Package Details */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Package Details</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Package Description
              </label>
              <Textarea
                placeholder="Describe the package contents (e.g., documents, food, electronics)"
                value={form.packageDescription}
                onChange={(e) => setForm({...form, packageDescription: e.target.value})}
                className="border-2 border-gray-200 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Package Weight
              </label>
              <div className="grid grid-cols-3 gap-2">
                {weightOptions.map(weight => (
                  <Button
                    key={weight}
                    variant={form.packageWeight === weight ? "default" : "outline"}
                    className={`text-sm ${form.packageWeight === weight ? "bg-blue-500" : ""}`}
                    onClick={() => setForm({...form, packageWeight: weight})}
                  >
                    {weight}
                  </Button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Package Value (Optional)
              </label>
              <Input
                type="number"
                placeholder="Enter package value for insurance"
                value={form.packageValue}
                onChange={(e) => setForm({...form, packageValue: e.target.value})}
                className="border-2 border-gray-200 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Delivery Options */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Delivery Speed</h3>
          
          <div className="space-y-3">
            {urgencyOptions.map(option => (
              <div 
                key={option.id}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-colors ${
                  form.urgency === option.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setForm({...form, urgency: option.id as any})}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{option.name}</h4>
                    <p className="text-sm text-gray-600">{option.description}</p>
                    <div className="flex items-center space-x-1 text-sm text-blue-600 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{option.time}</span>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-900">₹{option.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Book Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button 
          className="w-full h-14 bg-blue-500 hover:bg-blue-600 text-lg"
          onClick={handleSubmit}
          disabled={!form.pickupAddress || !form.deliveryAddress || !form.packageDescription}
        >
          <Package className="w-5 h-5 mr-2" />
          Continue to Confirm
        </Button>
      </div>
    </div>
  );
}
