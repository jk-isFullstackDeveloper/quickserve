import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import Header from "@/components/Header";
import { 
  ArrowLeft, 
  Search, 
  Star, 
  Clock, 
  MapPin,
  Plus,
  Minus,
  ShoppingCart,
  Filter
} from "lucide-react";
import { Restaurant, CartItem } from "@shared/types";

const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Palace",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop",
    rating: 4.5,
    deliveryTime: "25-30 mins",
    deliveryFee: 30,
    cuisine: ["Italian", "Pizza"],
    isOpen: true,
    distance: "1.2 km"
  },
  {
    id: "2", 
    name: "Spice Garden",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop",
    rating: 4.3,
    deliveryTime: "30-35 mins", 
    deliveryFee: 25,
    cuisine: ["Indian", "North Indian"],
    isOpen: true,
    distance: "0.8 km"
  },
  {
    id: "3",
    name: "Burger Junction",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop", 
    rating: 4.1,
    deliveryTime: "20-25 mins",
    deliveryFee: 35,
    cuisine: ["American", "Burgers"],
    isOpen: false,
    distance: "2.1 km"
  },
  {
    id: "4",
    name: "Sushi Express",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop",
    rating: 4.7,
    deliveryTime: "40-45 mins",
    deliveryFee: 50,
    cuisine: ["Japanese", "Sushi"],
    isOpen: true,
    distance: "3.2 km"
  }
];

const menuItems = {
  "1": [
    {
      id: "p1",
      name: "Margherita Pizza",
      description: "Fresh tomatoes, mozzarella cheese, basil",
      price: 299,
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=150&h=150&fit=crop",
      category: "Pizza",
      inStock: true,
      rating: 4.4
    },
    {
      id: "p2", 
      name: "Pepperoni Pizza",
      description: "Pepperoni, mozzarella cheese, tomato sauce",
      price: 399,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=150&h=150&fit=crop",
      category: "Pizza",
      inStock: true,
      rating: 4.6
    },
    {
      id: "p3",
      name: "Garlic Bread",
      description: "Crispy bread with garlic butter and herbs",
      price: 149,
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=150&h=150&fit=crop", 
      category: "Sides",
      inStock: true,
      rating: 4.2
    }
  ],
  "2": [
    {
      id: "s1",
      name: "Butter Chicken",
      description: "Tender chicken in rich tomato curry",
      price: 349,
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=150&h=150&fit=crop",
      category: "Main Course",
      inStock: true,
      rating: 4.5
    },
    {
      id: "s2",
      name: "Biryani",
      description: "Aromatic basmati rice with spiced chicken",
      price: 299,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=150&h=150&fit=crop",
      category: "Rice",
      inStock: true,
      rating: 4.7
    }
  ]
};

export default function Food() {
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { addItem, state } = useCart();
  const navigate = useNavigate();

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restaurant.cuisine.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddToCart = (item: any) => {
    const quantity = quantities[item.id] || 1;
    const cartItem: CartItem = {
      id: `${selectedRestaurant?.id}-${item.id}`,
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
      quantity,
      category: item.category,
      serviceType: 'food',
      restaurantId: selectedRestaurant?.id,
      restaurantName: selectedRestaurant?.name
    };
    
    addItem(cartItem);
    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
  };

  const updateQuantity = (itemId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }));
  };

  if (selectedRestaurant) {
    const items = menuItems[selectedRestaurant.id as keyof typeof menuItems] || [];
    
    return (
      <div className="min-h-screen bg-gray-50 main-content">
        {/* Header */}
        <Header
          title={selectedRestaurant.name}
          subtitle={`⭐ ${selectedRestaurant.rating} • 🕒 ${selectedRestaurant.deliveryTime}`}
          leftContent={
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedRestaurant(null)}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          }
        />

        {/* Restaurant Info */}
        <div className="bg-white mx-4 mt-20 rounded-2xl p-4 shadow-sm border border-gray-200">
          <img 
            src={selectedRestaurant.image} 
            alt={selectedRestaurant.name}
            className="w-full h-32 object-cover rounded-xl mb-3"
          />
          <div className="flex flex-wrap gap-2">
            {selectedRestaurant.cuisine.map(c => (
              <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-4 py-4 pb-24">
          <h3 className="text-lg font-semibold mb-4">Menu</h3>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
                <div className="flex gap-4">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                      <div className="flex items-center space-x-2">
                        {quantities[item.id] > 0 ? (
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="icon" 
                              variant="outline"
                              className="w-8 h-8"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center font-semibold">{quantities[item.id]}</span>
                            <Button 
                              size="icon" 
                              variant="outline"
                              className="w-8 h-8"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            size="sm"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="bg-brand-500 hover:bg-brand-600"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Add
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                {quantities[item.id] > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <Button 
                      className="w-full bg-brand-500 hover:bg-brand-600"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add {quantities[item.id]} to Cart - ₹{item.price * quantities[item.id]}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Cart Button */}
        {state.totalItems > 0 && (
          <div className="fixed bottom-4 left-4 right-4">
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

  return (
    <div className="min-h-screen bg-gray-50 main-content">
      {/* Header */}
      <Header
        title="Food Delivery"
        leftContent={
          <Link to="/home">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
        }
      />

      {/* Search Bar */}
      <div className="px-4 py-4 bg-white mt-20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search restaurants or cuisines"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-12 h-12 border-2 border-gray-200 focus:border-brand-500"
          />
          <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="px-4 pb-4 bg-white">
        <div className="flex space-x-3 overflow-x-auto">
          {["Fast Delivery", "Top Rated", "Pure Veg", "Offers"].map(filter => (
            <Badge key={filter} variant="secondary" className="whitespace-nowrap px-4 py-2">
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      {/* Restaurants List */}
      <div className="px-4 py-4 pb-24">
        <h3 className="text-lg font-semibold mb-4">Restaurants near you</h3>
        <div className="space-y-4">
          {filteredRestaurants.map(restaurant => (
            <div 
              key={restaurant.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setSelectedRestaurant(restaurant)}
            >
              <div className="flex gap-4">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name}
                  className="w-20 h-20 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">{restaurant.name}</h4>
                    {!restaurant.isOpen && (
                      <Badge variant="destructive" className="text-xs">Closed</Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{restaurant.rating}</span>
                    <span className="text-sm text-gray-600">•</span>
                    <Clock className="w-3 h-3 text-gray-600" />
                    <span className="text-sm text-gray-600">{restaurant.deliveryTime}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {restaurant.cuisine.map(c => (
                      <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{restaurant.distance}</span>
                    </div>
                    <span className="text-gray-600">₹{restaurant.deliveryFee} delivery</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Button */}
      {state.totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4">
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
