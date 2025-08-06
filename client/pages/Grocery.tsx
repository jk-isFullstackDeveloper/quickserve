import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { 
  ArrowLeft, 
  Search, 
  Plus, 
  Minus, 
  ShoppingCart,
  Star
} from "lucide-react";
import { Product, CartItem } from "@shared/types";

const categories = [
  { id: "dairy", name: "Dairy & Eggs", icon: "🥛" },
  { id: "fruits", name: "Fruits", icon: "🍎" },
  { id: "snacks", name: "Snacks", icon: "🍿" },
  { id: "beverages", name: "Beverages", icon: "🥤" },
  { id: "cleaning", name: "Cleaning", icon: "🧽" },
  { id: "personal", name: "Personal Care", icon: "🧴" }
];

const products: Product[] = [
  {
    id: "g1",
    name: "Fresh Milk",
    description: "Farm fresh full cream milk, 1L pack",
    price: 65,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=150&h=150&fit=crop",
    category: "dairy",
    inStock: true,
    unit: "1L",
    rating: 4.3
  },
  {
    id: "g2", 
    name: "Brown Bread",
    description: "Whole wheat brown bread, healthy choice",
    price: 45,
    originalPrice: 50,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&h=150&fit=crop",
    category: "dairy",
    inStock: true,
    rating: 4.1,
    discount: 10
  },
  {
    id: "g3",
    name: "Bananas",
    description: "Fresh ripe bananas, rich in potassium",
    price: 60,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=150&h=150&fit=crop",
    category: "fruits",
    inStock: true,
    unit: "1kg",
    rating: 4.5
  },
  {
    id: "g4",
    name: "Apples",
    description: "Crisp red apples, perfect for snacking",
    price: 180,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=150&h=150&fit=crop",
    category: "fruits", 
    inStock: true,
    unit: "1kg",
    rating: 4.4
  },
  {
    id: "g5",
    name: "Potato Chips",
    description: "Classic salted potato chips, family pack",
    price: 120,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=150&h=150&fit=crop",
    category: "snacks",
    inStock: true,
    weight: "200g",
    rating: 4.2
  },
  {
    id: "g6",
    name: "Orange Juice",
    description: "Fresh orange juice, vitamin C rich",
    price: 85,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=150&h=150&fit=crop",
    category: "beverages",
    inStock: true,
    unit: "1L",
    rating: 4.3
  }
];

export default function Grocery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { addItem, state } = useCart();
  const navigate = useNavigate();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || 1;
    const cartItem: CartItem = {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      quantity,
      category: product.category,
      serviceType: 'grocery'
    };
    
    addItem(cartItem);
    setQuantities(prev => ({ ...prev, [product.id]: 0 }));
  };

  const updateQuantity = (productId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(0, (prev[productId] || 0) + change)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 main-content">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Link to="/home">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Grocery Store</h1>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-white mt-20">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search for products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 border-2 border-gray-200 focus:border-brand-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-4 bg-white">
        <div className="flex space-x-3 overflow-x-auto">
          <Badge 
            variant={selectedCategory === "all" ? "default" : "secondary"}
            className={`whitespace-nowrap px-4 py-2 cursor-pointer ${
              selectedCategory === "all" ? "bg-brand-500" : ""
            }`}
            onClick={() => setSelectedCategory("all")}
          >
            All Items
          </Badge>
          {categories.map(category => (
            <Badge 
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "secondary"}
              className={`whitespace-nowrap px-4 py-2 cursor-pointer ${
                selectedCategory === category.id ? "bg-brand-500" : ""
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.icon} {category.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-4 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-32 object-cover rounded-xl mb-3"
              />
              
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{product.name}</h4>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">{product.description}</p>
              
              {product.rating && (
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-gray-600">{product.rating}</span>
                </div>
              )}
              
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice}</span>
                  )}
                  {product.unit && (
                    <div className="text-xs text-gray-500">{product.unit}</div>
                  )}
                </div>
                {product.discount && (
                  <Badge variant="destructive" className="text-xs">{product.discount}% OFF</Badge>
                )}
              </div>
              
              {quantities[product.id] > 0 ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <Button 
                      size="icon" 
                      variant="outline"
                      className="w-8 h-8"
                      onClick={() => updateQuantity(product.id, -1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-8 text-center font-semibold">{quantities[product.id]}</span>
                    <Button 
                      size="icon" 
                      variant="outline"
                      className="w-8 h-8"
                      onClick={() => updateQuantity(product.id, 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                  <Button 
                    className="w-full bg-brand-500 hover:bg-brand-600 text-sm h-9"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart - ₹{product.price * quantities[product.id]}
                  </Button>
                </div>
              ) : (
                <Button 
                  className="w-full bg-brand-500 hover:bg-brand-600 text-sm h-9"
                  onClick={() => updateQuantity(product.id, 1)}
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add
                </Button>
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
