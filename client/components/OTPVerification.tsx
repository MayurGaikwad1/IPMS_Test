import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Smartphone,
  Clock,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  otpService,
  OTPResponse,
  OTPVerificationResponse,
} from "@/services/otpService";

interface OTPVerificationProps {
  phoneNumber: string;
  onVerificationSuccess: () => void;
  onBack?: () => void;
  className?: string;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({
  phoneNumber,
  onVerificationSuccess,
  onBack,
  className,
}) => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingOTP, setIsGeneratingOTP] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info">(
    "info",
  );
  const [timeLeft, setTimeLeft] = useState(0);
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [generatedOTP, setGeneratedOTP] = useState(""); // For demo display
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer for OTP expiry
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && otpGenerated) {
      setMessage("OTP has expired. Please request a new OTP.");
      setMessageType("error");
      setOtpGenerated(false);
    }
  }, [timeLeft, otpGenerated]);

  // Auto-generate OTP on component mount
  useEffect(() => {
    generateOTP();
  }, []);

  const generateOTP = async () => {
    setIsGeneratingOTP(true);
    setMessage("");

    try {
      const response: OTPResponse = await otpService.generateOTP(phoneNumber);

      if (response.success) {
        setMessage(response.message);
        setMessageType("success");
        setOtpGenerated(true);
        setGeneratedOTP(response.otp || ""); // For demo display

        if (response.expiresAt) {
          setExpiresAt(response.expiresAt);
          const secondsLeft = Math.floor(
            (response.expiresAt.getTime() - Date.now()) / 1000,
          );
          setTimeLeft(secondsLeft);
        }
      } else {
        setMessage(response.message);
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Failed to generate OTP. Please try again.");
      setMessageType("error");
    } finally {
      setIsGeneratingOTP(false);
    }
  };

  const verifyOTP = async () => {
    if (otp.length !== 6) {
      setMessage("Please enter a valid 6-digit OTP");
      setMessageType("error");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const response: OTPVerificationResponse = await otpService.verifyOTP(
        phoneNumber,
        otp,
      );

      if (response.success && response.isValid) {
        setMessage("OTP verified successfully! Redirecting...");
        setMessageType("success");
        setTimeout(() => {
          onVerificationSuccess();
        }, 1500);
      } else {
        setMessage(response.message);
        setMessageType("error");
        setOtp(""); // Clear OTP on error
        // Focus first input
        otpInputRefs.current[0]?.focus();
      }
    } catch (error) {
      setMessage("Verification failed. Please try again.");
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newOtp = otp.split("");
    newOtp[index] = value;
    setOtp(newOtp.join(""));

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    setOtp(pastedData);

    // Focus the last filled input or the next empty one
    const nextIndex = Math.min(pastedData.length, 5);
    otpInputRefs.current[nextIndex]?.focus();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const maskPhoneNumber = (phone: string) => {
    return phone.replace(/(\+91-)(\d{3})(\d{4})(\d{3})/, "$1$2****$4");
  };

  return (
    <Card className={cn("w-full max-w-md mx-auto", className)}>
      <CardHeader className="text-center space-y-4">
        <div className="flex items-center justify-center">
          <div className="p-3 bg-blue-100 rounded-full">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <div>
          <CardTitle className="text-2xl">OTP Verification</CardTitle>
          <CardDescription className="mt-2">
            Enter the 6-digit code sent to your phone
          </CardDescription>
        </div>

        {/* Phone number display */}
        <div className="flex items-center justify-center gap-2 p-3 bg-gray-50 rounded-lg">
          <Smartphone className="w-4 h-4 text-gray-600" />
          <span className="font-mono text-sm">
            {maskPhoneNumber(phoneNumber)}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Demo OTP Display - Remove in production */}
        {generatedOTP && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>Demo Mode:</strong> Your OTP is{" "}
              <span className="font-mono font-bold text-lg">
                {generatedOTP}
              </span>
            </AlertDescription>
          </Alert>
        )}

        {/* OTP Input Fields */}
        <div className="space-y-4">
          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <Input
                key={index}
                ref={(el) => (otpInputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                pattern="[0-9]"
                maxLength={1}
                value={otp[index] || ""}
                onChange={(e) => handleOTPChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="w-12 h-12 text-center text-lg font-bold"
                disabled={isLoading || !otpGenerated}
              />
            ))}
          </div>

          {/* Timer */}
          {otpGenerated && timeLeft > 0 && (
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Expires in {formatTime(timeLeft)}</span>
            </div>
          )}
        </div>

        {/* Message Display */}
        {message && (
          <Alert
            className={cn(
              messageType === "success" && "border-green-200 bg-green-50",
              messageType === "error" && "border-red-200 bg-red-50",
              messageType === "info" && "border-blue-200 bg-blue-50",
            )}
          >
            {messageType === "success" && (
              <CheckCircle className="h-4 w-4 text-green-600" />
            )}
            {messageType === "error" && (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            {messageType === "info" && (
              <Shield className="h-4 w-4 text-blue-600" />
            )}
            <AlertDescription
              className={cn(
                messageType === "success" && "text-green-800",
                messageType === "error" && "text-red-800",
                messageType === "info" && "text-blue-800",
              )}
            >
              {message}
            </AlertDescription>
          </Alert>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={verifyOTP}
            disabled={otp.length !== 6 || isLoading || !otpGenerated}
            className="w-full h-12"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Verifying...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Verify OTP
              </div>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={generateOTP}
            disabled={isGeneratingOTP || (otpGenerated && timeLeft > 240)} // Allow resend only in last minute
            className="w-full"
          >
            {isGeneratingOTP ? (
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Generating...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                {otpGenerated ? "Resend OTP" : "Generate OTP"}
              </div>
            )}
          </Button>

          {onBack && (
            <Button variant="ghost" onClick={onBack} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Login
            </Button>
          )}
        </div>

        {/* Instructions */}
        <div className="text-xs text-gray-500 text-center space-y-1">
          <p>• OTP is valid for 5 minutes</p>
          <p>• Check your SMS for the verification code</p>
          <p>• You can request a new OTP if needed</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default OTPVerification;
