import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { 
  Home, 
  ShoppingCart, 
  Package, 
  User,
  RotateCcw
} from "lucide-react";

const navItems = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    href: "/home",
    badge: false
  },
  {
    id: "orders",
    label: "Orders",
    icon: Package,
    href: "/orders",
    badge: false
  },
  {
    id: "cart",
    label: "Cart",
    icon: ShoppingCart,
    href: "/cart",
    badge: true
  },
  {
    id: "subscriptions",
    label: "Plans",
    icon: RotateCcw,
    href: "/my-subscriptions",
    badge: false
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    href: "/profile",
    badge: false
  }
];

export default function BottomNavigation() {
  const location = useLocation();
  const { state } = useCart();

  // Don't show on auth pages or splash screen
  const hideOnRoutes = ['/', '/auth'];
  if (hideOnRoutes.includes(location.pathname)) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-2 py-2">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          const showBadge = item.badge && state.totalItems > 0;
          
          return (
            <Link
              key={item.id}
              to={item.href}
              className={`flex flex-col items-center justify-center px-3 py-2 rounded-xl transition-colors relative ${
                isActive 
                  ? 'text-brand-600 bg-brand-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'text-brand-600' : 'text-gray-500'}`} />
                {showBadge && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-medium">
                      {state.totalItems > 9 ? '9+' : state.totalItems}
                    </span>
                  </div>
                )}
              </div>
              <span className={`text-xs mt-1 font-medium ${
                isActive ? 'text-brand-600' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
