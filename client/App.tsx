import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";

// Import all pages
import SplashScreen from "./pages/SplashScreen";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
import Food from "./pages/Food";
import Grocery from "./pages/Grocery";
import Vegetables from "./pages/Vegetables";
import Pickup from "./pages/Pickup";
import Subscription from "./pages/Subscription";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import SubscriptionCheckout from "./pages/SubscriptionCheckout";
import SubscriptionConfirmation from "./pages/SubscriptionConfirmation";
import MySubscriptions from "./pages/MySubscriptions";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import BottomNavigation from "./components/BottomNavigation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* App flow routes */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/home" element={<Home />} />
          
          {/* Service routes */}
          <Route path="/food" element={<Food />} />
          <Route path="/grocery" element={<Grocery />} />
          <Route path="/vegetables" element={<Vegetables />} />
          <Route path="/pickup" element={<Pickup />} />
          <Route path="/subscription" element={<Subscription />} />

          {/* Cart and Checkout */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />

          {/* Subscription Routes */}
          <Route path="/subscription-checkout" element={<SubscriptionCheckout />} />
          <Route path="/subscription-confirmation" element={<SubscriptionConfirmation />} />
          <Route path="/my-subscriptions" element={<MySubscriptions />} />

          {/* User Routes */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />

          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BottomNavigation />
      </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
