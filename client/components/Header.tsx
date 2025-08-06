import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import UserMenu from "./UserMenu";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  leftContent?: ReactNode;
  rightContent?: ReactNode;
  showUserMenu?: boolean;
  showNotifications?: boolean;
}

export default function Header({ 
  title, 
  subtitle, 
  leftContent, 
  rightContent, 
  showUserMenu = true, 
  showNotifications = true 
}: HeaderProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center space-x-3">
            {leftContent}
            {title && (
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-gray-600">{subtitle}</p>
                )}
              </div>
            )}
          </div>
          
          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {rightContent}
            {showNotifications && (
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </Button>
            )}
            {showUserMenu && <UserMenu />}
          </div>
        </div>
      </div>
    </div>
  );
}
