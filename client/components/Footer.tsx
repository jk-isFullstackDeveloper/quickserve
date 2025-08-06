import { Link } from "react-router-dom";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Download,
  Smartphone,
  Monitor
} from "lucide-react";

const footerSections = [
  {
    title: "Services",
    links: [
      { label: "Food Delivery", href: "/food" },
      { label: "Grocery Shopping", href: "/grocery" },
      { label: "Fresh Vegetables", href: "/vegetables" },
      { label: "Pickup Service", href: "/pickup" },
      { label: "Subscriptions", href: "/subscription" }
    ]
  },
  {
    title: "Account",
    links: [
      { label: "My Orders", href: "/orders" },
      { label: "My Subscriptions", href: "/my-subscriptions" },
      { label: "My Profile", href: "/profile" },
      { label: "Payment Methods", href: "/payment-methods" },
      { label: "Addresses", href: "/addresses" }
    ]
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Contact Us", href: "/support" },
      { label: "Track Order", href: "/track" },
      { label: "Report Issue", href: "/report" },
      { label: "FAQs", href: "/faq" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partner with Us", href: "/partner" },
      { label: "Investor Relations", href: "/investors" },
      { label: "Press & Media", href: "/press" }
    ]
  }
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Shipping Policy", href: "/shipping" }
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/quickserve", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/quickserve", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com/quickserve", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/quickserve", label: "LinkedIn" }
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Brand Section */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-brand-500 rounded-xl flex items-center justify-center">
                <svg 
                  viewBox="0 0 24 24" 
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">QuickServe</h2>
                <p className="text-gray-400">Your everyday services, delivered</p>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed max-w-md">
              QuickServe is your one-stop solution for food delivery, grocery shopping, 
              fresh vegetables, pickup services, and subscription plans. Fast, reliable, 
              and convenient delivery at your doorstep.
            </p>
          </div>

          {/* Contact Information */}
          <div className="mb-8 bg-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-brand-400" />
                  <div>
                    <p className="text-gray-300">Head Office</p>
                    <p className="text-sm text-gray-400">
                      123 Business Park, Sector 18<br />
                      Noida, Uttar Pradesh 201301
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-brand-400" />
                  <div>
                    <p className="text-gray-300">Customer Support</p>
                    <p className="text-sm text-gray-400">
                      +91 1800-123-4567 (Toll Free)<br />
                      +91 9876543210 (Mobile)
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-brand-400" />
                  <div>
                    <p className="text-gray-300">Email Support</p>
                    <p className="text-sm text-gray-400">
                      support@quickserve.com<br />
                      business@quickserve.com
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-brand-400" />
                  <div>
                    <p className="text-gray-300">Support Hours</p>
                    <p className="text-sm text-gray-400">
                      24/7 Customer Support<br />
                      Mon-Sun: 6:00 AM - 12:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-lg font-semibold text-white mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        to={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* App Download Section */}
          <div className="mb-8 bg-gradient-to-r from-brand-600 to-brand-700 rounded-2xl p-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-white mb-2">Download QuickServe App</h3>
              <p className="text-brand-100 mb-4">
                Get the best experience with our mobile app. Order faster, track easily, and enjoy exclusive app-only offers.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <a 
                  href="#" 
                  className="flex items-center space-x-3 bg-black text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                >
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-xs text-gray-300">Download on the</p>
                    <p className="font-semibold">App Store</p>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="flex items-center space-x-3 bg-black text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                >
                  <Download className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-xs text-gray-300">Get it on</p>
                    <p className="font-semibold">Google Play</p>
                  </div>
                </a>
                
                <a 
                  href="#" 
                  className="flex items-center space-x-3 bg-black text-white px-4 py-3 rounded-xl hover:bg-gray-800 transition-colors"
                >
                  <Monitor className="w-6 h-6" />
                  <div className="text-left">
                    <p className="text-xs text-gray-300">Available on</p>
                    <p className="font-semibold">Web App</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mb-8 bg-gray-800 rounded-2xl p-6">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-white mb-2">Stay Updated</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for exclusive offers, new service updates, and delivery tips.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto md:mx-0">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:border-brand-500 focus:outline-none"
                />
                <button className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-medium transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4 text-center md:text-left">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-800 hover:bg-brand-500 rounded-xl flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="px-4 py-6">
          <div className="max-w-6xl mx-auto">
            {/* Legal Links */}
            <div className="mb-4">
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                {legalLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Copyright and Additional Info */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <div className="text-center md:text-left">
                <p>© 2024 QuickServe Technologies Pvt. Ltd. All rights reserved.</p>
                <p className="mt-1">
                  FSSAI License: 12345678901234 | GST: 09ABCDE1234F1Z5
                </p>
              </div>
              
              <div className="text-center md:text-right">
                <p>Made with ❤️ in India</p>
                <p className="mt-1">Version 1.0.0 | Last updated: January 2024</p>
              </div>
            </div>

            {/* Additional Disclaimers */}
            <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500 text-center">
              <p className="mb-2">
                QuickServe is committed to providing safe and hygienic delivery services. 
                All our delivery partners follow strict safety protocols.
              </p>
              <p>
                Delivery charges and times may vary based on location and availability. 
                Prices are inclusive of all taxes unless specified otherwise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
