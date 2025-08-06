import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";

interface ServicePlaceholderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function ServicePlaceholder({ title, description, icon, color }: ServicePlaceholderProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 py-4">
          <div className="flex items-center space-x-3">
            <Link to="/home">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center`}>
              {icon}
            </div>
            <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="w-24 h-24 bg-gray-200 rounded-2xl flex items-center justify-center mb-6">
          <Construction className="w-12 h-12 text-gray-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          {title} Service Coming Soon
        </h2>
        
        <p className="text-gray-600 mb-8 max-w-sm leading-relaxed">
          {description} This feature is currently under development and will be available soon.
        </p>
        
        <div className="space-y-3">
          <Button 
            className="bg-brand-500 hover:bg-brand-600 px-8"
            disabled
          >
            Notify Me When Ready
          </Button>
          
          <Link to="/home">
            <Button variant="outline" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
        
        <p className="text-sm text-gray-500 mt-8">
          Want this feature implemented? Continue prompting to have it built!
        </p>
      </div>
    </div>
  );
}
