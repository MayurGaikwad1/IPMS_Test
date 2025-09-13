import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { demoUsers } from "@shared/demo-data";
import { Users, Building2, Shield, Settings } from "lucide-react";

const RoleSwitcher: React.FC = () => {
  const { user, login } = useAuth();

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Sales Account Manager":
        return <Users className="w-5 h-5 text-blue-600" />;
      case "Business PMO":
        return <Building2 className="w-5 h-5 text-green-600" />;
      case "System Admin":
        return <Shield className="w-5 h-5 text-red-600" />;
      default:
        return <Settings className="w-5 h-5 text-gray-600" />;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Sales Account Manager":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Business PMO":
        return "bg-green-100 text-green-800 border-green-300";
      case "System Admin":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const handleRoleSwitch = async (userId: string) => {
    try {
      await login(userId, "company123"); // Demo password
    } catch (error) {
      console.error("Error switching role:", error);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-6 h-6" />
          Role Switcher - Demo Mode
        </CardTitle>
        <p className="text-muted-foreground">
          Switch between different user roles to test various functionalities.
          Current user: <span className="font-semibold">{user?.name}</span>
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {demoUsers.map((demoUser) => (
            <Card
              key={demoUser.id}
              className={`transition-all duration-200 hover:shadow-lg cursor-pointer ${
                user?.id === demoUser.id
                  ? "ring-2 ring-primary ring-offset-2"
                  : ""
              }`}
              onClick={() => handleRoleSwitch(demoUser.userId)}
            >
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {getRoleIcon(demoUser.role)}
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{demoUser.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {demoUser.department}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className={`text-xs ${getRoleBadgeColor(demoUser.role)}`}
                  >
                    {demoUser.role}
                  </Badge>

                  <div className="pt-2">
                    <Button
                      size="sm"
                      variant={user?.id === demoUser.id ? "default" : "outline"}
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRoleSwitch(demoUser.userId);
                      }}
                    >
                      {user?.id === demoUser.id
                        ? "Current User"
                        : "Switch to Role"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">
            Role Access Summary:
          </h4>
          <div className="grid gap-2 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>
                <strong>Sales Account Manager:</strong> Dashboard, Create Ideas,
                My Ideas, Approvals, JIRA Tracking
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-green-600" />
              <span>
                <strong>Business PMO:</strong> Dashboard, All Ideas, Approach
                Notes, JIRA Tracking
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-600" />
              <span>
                <strong>System Admin:</strong> All features + Admin Dashboard,
                User Management
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RoleSwitcher;
