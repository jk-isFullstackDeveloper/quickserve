import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import { 
  UtensilsCrossed, 
  ShoppingCart, 
  Carrot, 
  Truck, 
  RotateCcw,
  Bell,
  User,
  MapPin,
  ChevronRight,
  Plus,
  Star
} from "lucide-react";

const services = [
  {
    id: "food",
    title: "Food",
    description: "Order from your favorite restaurants",
    icon: UtensilsCrossed,
    color: "bg-orange-500",
    href: "/food"
  },
  {
    id: "grocery",
    title: "Grocery",
    description: "Fresh groceries delivered to your door",
    icon: ShoppingCart,
    color: "bg-green-500",
    href: "/grocery"
  },
  {
    id: "vegetables",
    title: "Vegetables",
    description: "Farm fresh vegetables & fruits",
    icon: Carrot,
    color: "bg-emerald-500",
    href: "/vegetables"
  },
  {
    id: "pickup",
    title: "Pickup",
    description: "Send packages anywhere in the city",
    icon: Truck,
    color: "bg-blue-500",
    href: "/pickup"
  },
  {
    id: "subscription",
    title: "Subscription",
    description: "Regular deliveries & special offers",
    icon: RotateCcw,
    color: "bg-purple-500",
    href: "/subscription"
  }
];

// All products from different services
const allProducts = [
  // Food items
  {
    id: "food-1",
    name: "Margherita Pizza",
    price: 299,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=120&fit=crop",
    category: "Food",
    serviceType: "food",
    rating: 4.4
  },
  {
    id: "food-2",
    name: "Butter Chicken",
    price: 349,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=120&h=120&fit=crop",
    category: "Food",
    serviceType: "food",
    rating: 4.5
  },
  {
    id: "food-3",
    name: "Biryani",
    price: 299,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=120&h=120&fit=crop",
    category: "Food",
    serviceType: "food",
    rating: 4.7
  },
  
  // Grocery items
  {
    id: "grocery-1",
    name: "Fresh Milk",
    price: 65,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&h=120&fit=crop",
    category: "Grocery",
    serviceType: "grocery",
    unit: "1L"
  },
  {
    id: "grocery-2",
    name: "Brown Bread",
    price: 45,
    originalPrice: 50,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop",
    category: "Grocery",
    serviceType: "grocery",
    discount: 10
  },
  {
    id: "grocery-3",
    name: "Bananas",
    price: 60,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=120&h=120&fit=crop",
    category: "Grocery",
    serviceType: "grocery",
    unit: "1kg"
  },
  
  // Vegetable items
  {
    id: "veg-1",
    name: "Fresh Tomatoes",
    price: 45,
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=120&h=120&fit=crop",
    category: "Vegetables",
    serviceType: "vegetables",
    unit: "1kg"
  },
  {
    id: "veg-2",
    name: "Organic Carrots",
    price: 60,
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=120&h=120&fit=crop",
    category: "Vegetables",
    serviceType: "vegetables",
    unit: "500g"
  },
  {
    id: "veg-3",
    name: "Fresh Spinach",
    price: 25,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=120&h=120&fit=crop",
    category: "Vegetables",
    serviceType: "vegetables",
    unit: "250g"
  },
  {
    id: "veg-4",
    name: "Green Apples",
    price: 200,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=120&h=120&fit=crop",
    category: "Vegetables",
    serviceType: "vegetables",
    unit: "1kg"
  },
  
  // More food items
  {
    id: "food-4",
    name: "Pepperoni Pizza",
    price: 399,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=120&h=120&fit=crop",
    category: "Food",
    serviceType: "food",
    rating: 4.6
  },
  {
    id: "food-5",
    name: "Garlic Bread",
    price: 149,
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=120&h=120&fit=crop",
    category: "Food",
    serviceType: "food",
    rating: 4.2
  },
  
  // More grocery items
  {
    id: "grocery-4",
    name: "Potato Chips",
    price: 120,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop",
    category: "Grocery",
    serviceType: "grocery",
    weight: "200g"
  },
  {
    id: "grocery-5",
    name: "Orange Juice",
    price: 85,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=120&h=120&fit=crop",
    category: "Grocery",
    serviceType: "grocery",
    unit: "1L"
  }
];

export default function Home() {
  const { state, addItem } = useCart();
  const navigate = useNavigate();
  const [randomProducts, setRandomProducts] = useState<any[]>([]);

  useEffect(() => {
    // Shuffle and pick random products
    const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
    setRandomProducts(shuffled.slice(0, 12));
  }, []);

  const handleQuickAdd = (product: any) => {
    const cartItem = {
      id: product.id,
      name: product.name,
      description: `Quick add from ${product.category}`,
      price: product.price,
      image: product.image,
      quantity: 1,
      category: product.category,
      serviceType: product.serviceType
    };
    
    addItem(cartItem);
  };

  return (
    <div className="min-h-screen bg-gray-50 main-content">
      {/* Header */}
      <Header
        leftContent={
          <>
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-white"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">QuickServe</h1>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <MapPin className="w-3 h-3" />
                <span>Deliver to Home</span>
              </div>
            </div>
          </>
        }
      />

      {/* Welcome Section */}
      <div className="px-4 py-6 mt-20">
        <div className="bg-gradient-to-r from-brand-500 to-brand-600 rounded-2xl p-6 text-white">
          <h2 className="text-xl font-bold mb-2">Welcome back!</h2>
          <p className="text-brand-100 mb-4">What would you like to order today?</p>
          <Button 
            variant="secondary" 
            className="bg-white text-brand-600 hover:bg-gray-100"
          >
            View Recent Orders
          </Button>
        </div>
      </div>

      {/* Services Horizontal Scroll */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Our Services</h3>
          <Button variant="ghost" size="sm" className="text-brand-600">
            <span>View All</span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.id}
                to={service.href}
                className="flex-none"
              >
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow w-40">
                  <div className={`w-12 h-12 ${service.color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{service.title}</h4>
                  <p className="text-xs text-gray-600 leading-snug">{service.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>


      {/* Random Products Section */}
      <div className="px-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Trending Products</h3>
          <Button variant="ghost" size="sm" className="text-brand-600">
            <span>See All</span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {randomProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-200">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-24 object-cover rounded-xl mb-2"
                />
                <Badge 
                  variant="secondary" 
                  className={`absolute top-2 left-2 text-xs ${
                    product.serviceType === 'food' ? 'bg-orange-100 text-orange-700' :
                    product.serviceType === 'grocery' ? 'bg-green-100 text-green-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {product.category}
                </Badge>
                {product.discount && (
                  <Badge className="absolute top-2 right-2 bg-red-500 text-white text-xs">
                    {product.discount}% OFF
                  </Badge>
                )}
              </div>
              
              <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-1">{product.name}</h4>
              
              {product.rating && (
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-gray-600">{product.rating}</span>
                </div>
              )}
              
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-500 line-through ml-1">₹{product.originalPrice}</span>
                  )}
                  {(product.unit || product.weight) && (
                    <div className="text-xs text-gray-500">{product.unit || product.weight}</div>
                  )}
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button 
                  size="sm"
                  className="flex-1 bg-brand-500 hover:bg-brand-600 text-xs h-8"
                  onClick={() => handleQuickAdd(product)}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="px-2 h-8"
                  onClick={() => navigate(`/${product.serviceType}`)}
                >
                  <ChevronRight className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 mb-3">Discover more from our services</p>
          <div className="flex justify-center space-x-3">
            <Link to="/food">
              <Button variant="outline" size="sm" className="text-orange-600 border-orange-200">
                More Food
              </Button>
            </Link>
            <Link to="/grocery">
              <Button variant="outline" size="sm" className="text-green-600 border-green-200">
                More Grocery
              </Button>
            </Link>
            <Link to="/vegetables">
              <Button variant="outline" size="sm" className="text-emerald-600 border-emerald-200">
                More Vegetables
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Cart Button */}
      {state.totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 z-40">
          <Button 
            className="w-full h-14 bg-brand-500 hover:bg-brand-600 shadow-lg"
            onClick={() => navigate('/cart')}
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            View Cart ({state.totalItems} items) - ₹{state.totalAmount}
          </Button>
        </div>
      )}
    </div>
  );
}
