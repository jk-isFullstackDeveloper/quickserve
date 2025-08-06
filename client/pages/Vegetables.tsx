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
  Leaf
} from "lucide-react";
import { Product, CartItem } from "@shared/types";

const categories = [
  { id: "vegetables", name: "Vegetables", icon: "🥕" },
  { id: "fruits", name: "Fruits", icon: "🍎" },
  { id: "leafy", name: "Leafy Greens", icon: "🥬" },
  { id: "herbs", name: "Herbs", icon: "🌿" }
];

const products: Product[] = [
  {
    id: "v1",
    name: "Fresh Tomatoes",
    description: "Juicy red tomatoes, farm fresh",
    price: 45,
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=150&h=150&fit=crop",
    category: "vegetables",
    inStock: true,
    unit: "1kg",
    rating: 4.5
  },
  {
    id: "v2",
    name: "Organic Carrots",
    description: "Sweet and crunchy organic carrots",
    price: 60,
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=150&h=150&fit=crop",
    category: "vegetables",
    inStock: true,
    unit: "500g",
    rating: 4.4
  },
  {
    id: "v3",
    name: "Fresh Spinach",
    description: "Fresh green spinach leaves, rich in iron",
    price: 25,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=150&h=150&fit=crop",
    category: "leafy",
    inStock: true,
    unit: "250g",
    rating: 4.3
  },
  {
    id: "v4",
    name: "Green Apples",
    description: "Crisp green apples, perfect for health",
    price: 200,
    image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=150&h=150&fit=crop",
    category: "fruits",
    inStock: true,
    unit: "1kg",
    rating: 4.6
  },
  {
    id: "v5",
    name: "Fresh Mint",
    description: "Aromatic fresh mint leaves",
    price: 15,
    image: "https://images.unsplash.com/photo-1628555421516-2a0ad001d596?w=150&h=150&fit=crop",
    category: "herbs",
    inStock: true,
    unit: "50g",
    rating: 4.2
  },
  {
    id: "v6",
    name: "Potatoes",
    description: "Fresh potatoes, perfect for cooking",
    price: 35,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=150&h=150&fit=crop",
    category: "vegetables",
    inStock: true,
    unit: "1kg",
    rating: 4.1
  }
];

export default function Vegetables() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { addItem, state } = useCart();
  const navigate = useNavigate();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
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
      serviceType: 'vegetables'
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
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-lg font-semibold text-gray-900">Fresh Vegetables</h1>
          </div>
        </div>
      </div>

      {/* Fresh Guarantee Banner */}
      <div className="px-4 py-4 bg-emerald-50 mt-20">
        <div className="bg-emerald-100 rounded-2xl p-4 border border-emerald-200">
          <h3 className="text-emerald-800 font-semibold mb-1">🌱 Farm Fresh Guarantee</h3>
          <p className="text-sm text-emerald-700">
            Fresh from local farms, delivered within 24 hours of harvest
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-4 bg-white">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search vegetables and fruits"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 border-2 border-gray-200 focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-4 bg-white">
        <div className="flex space-x-3 overflow-x-auto">
          <Badge 
            variant={selectedCategory === "all" ? "default" : "secondary"}
            className={`whitespace-nowrap px-4 py-2 cursor-pointer ${
              selectedCategory === "all" ? "bg-emerald-500" : ""
            }`}
            onClick={() => setSelectedCategory("all")}
          >
            All Fresh
          </Badge>
          {categories.map(category => (
            <Badge 
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "secondary"}
              className={`whitespace-nowrap px-4 py-2 cursor-pointer ${
                selectedCategory === category.id ? "bg-emerald-500" : ""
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
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-xl mb-3"
                />
                <Badge className="absolute top-2 left-2 bg-emerald-500 text-xs">Fresh</Badge>
              </div>
              
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{product.name}</h4>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                  <div className="text-xs text-gray-500">{product.unit}</div>
                </div>
                <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700">
                  ⭐ {product.rating}
                </Badge>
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
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-sm h-9"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart - ₹{product.price * quantities[product.id]}
                  </Button>
                </div>
              ) : (
                <Button 
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-sm h-9"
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
