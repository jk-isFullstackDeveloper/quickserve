import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Phone, Shield } from "lucide-react";

export default function Auth() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOTP = async () => {
    if (phoneNumber.length < 10) return;
    
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setStep("otp");
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 6) return;
    
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    navigate("/home");
  };

  const handleBack = () => {
    if (step === "otp") {
      setStep("phone");
      setOtp("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-brand-100 flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4 pt-12">
        {step === "otp" && (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={handleBack}
            className="mr-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        )}
        <h1 className="text-xl font-semibold text-gray-900">
          {step === "phone" ? "Welcome to QuickServe" : "Verify OTP"}
        </h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center px-6 pb-20">
        <div className="max-w-sm mx-auto w-full">
          {step === "phone" ? (
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Phone className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Enter your mobile number
              </h2>
              <p className="text-gray-600 mb-8">
                We'll send you a verification code to confirm your number
              </p>

              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
                    +91
                  </div>
                  <Input
                    type="tel"
                    placeholder="Enter mobile number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="pl-12 h-14 text-lg border-2 border-gray-200 focus:border-brand-500"
                  />
                </div>
                
                <Button 
                  onClick={handleSendOTP}
                  disabled={phoneNumber.length < 10 || loading}
                  className="w-full h-14 text-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Send OTP"
                  )}
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-500 rounded-2xl flex items-center justify-center mx-auto mb-8">
                <Shield className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Enter verification code
              </h2>
              <p className="text-gray-600 mb-8">
                We've sent a 6-digit code to +91 {phoneNumber}
              </p>

              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="h-14 text-lg text-center border-2 border-gray-200 focus:border-brand-500 tracking-widest"
                />
                
                <Button 
                  onClick={handleVerifyOTP}
                  disabled={otp.length < 6 || loading}
                  className="w-full h-14 text-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Verify & Continue"
                  )}
                </Button>

                <Button 
                  variant="ghost"
                  onClick={() => setStep("phone")}
                  className="w-full text-brand-600"
                >
                  Didn't receive OTP? Change number
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
