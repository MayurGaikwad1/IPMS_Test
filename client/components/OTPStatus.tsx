import React from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Shield, Smartphone, CheckCircle } from "lucide-react";
import { otpService } from "@/services/otpService";

interface OTPStatusProps {
  className?: string;
}

const OTPStatus: React.FC<OTPStatusProps> = ({ className }) => {
  const configuredPhone = otpService.getConfiguredPhoneNumber();

  return (
    <Alert className={`border-green-200 bg-green-50 ${className}`}>
      <Shield className="h-4 w-4 text-green-600" />
      <AlertDescription className="text-green-800">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-semibold">OTP Authentication Active</p>
            <div className="flex items-center gap-2 text-sm">
              <Smartphone className="w-3 h-3" />
              <span>Configured for: </span>
              <Badge variant="outline" className="font-mono text-xs bg-white">
                {configuredPhone}
              </Badge>
            </div>
          </div>
          <CheckCircle className="w-5 h-5 text-green-600" />
        </div>
      </AlertDescription>
    </Alert>
  );
};

export default OTPStatus;
