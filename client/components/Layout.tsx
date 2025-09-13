import React, { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Building2,
  Users,
  Shield,
  Settings,
  Home,
  Lightbulb,
  Plus,
  CheckSquare,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  FileText,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getNotificationsForUser } from "@shared/demo-data";
import HelpChatbot from "@/components/HelpChatbot";
import { toast } from "@/hooks/use-toast";

const Layout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const [notifications, setNotifications] = useState(getNotificationsForUser(user.id));
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Notification management functions
  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
    toast({
      title: "Marked as read",
      description: "Notification marked as read",
    });
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, read: true })));
    toast({
      title: "All notifications marked as read",
      description: `${unreadCount} notifications marked as read`,
    });
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    toast({
      title: "Notifications cleared",
      description: "All notifications have been cleared",
    });
  };

  // Simulate real-time notifications (for demo purposes)
  React.useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add a new notification every 30 seconds (for demo)
      if (Math.random() > 0.95) { // 5% chance every 30 seconds
        const newNotification = {
          id: `notif-${Date.now()}`,
          userId: user.id,
          title: "System Update",
          message: "Your idea status has been updated. Click to view details.",
          createdAt: new Date(),
          read: false,
          type: "info" as const,
        };
        setNotifications(prev => [newNotification, ...prev]);

        // Show a toast for the new notification
        toast({
          title: "🔔 New Notification",
          description: newNotification.message,
        });
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [user.id]);

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "Sales Account Manager":
        return <Users className="w-4 h-4" />;
      case "Business PMO":
        return <Building2 className="w-4 h-4" />;
      case "Partner Manager":
        return <Shield className="w-4 h-4" />;
      case "System Admin":
        return <Settings className="w-4 h-4" />;
      default:
        return <Users className="w-4 h-4" />;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Sales Account Manager":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Business PMO":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Partner Manager":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
      case "System Admin":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  // Role-based navigation according to new BRD
  const navigation = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: Home,
      // System Admin removed intentionally so admins only see Admin Dashboard
      roles: ["Sales Account Manager", "Business PMO"],
    },
    {
      name: "Create Idea",
      href: "/ideas/create",
      icon: Plus,
      roles: ["Sales Account Manager"],
    },
    {
      name: "My Ideas",
      href: "/ideas",
      icon: Lightbulb,
      roles: ["Sales Account Manager"],
    },
    {
      name: "Pending Approvals",
      href: "/approvals",
      icon: Clock,
      roles: ["Sales Account Manager"],
    },
    {
      name: "Approach Notes",
      href: "/approach-notes",
      icon: FileText,
      roles: ["Business PMO"],
    },
    {
      name: "Admin Dashboard",
      href: "/admin/dashboard",
      icon: Shield,
      roles: ["System Admin"],
    },
    {
      name: "User Management",
      href: "/admin/users",
      icon: Users,
      roles: ["System Admin"],
    },
  ];

  // Filter navigation based on user role
  const userNavigation = navigation.filter((item) =>
    item.roles.includes(user.role),
  );

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard" || location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
  <div className="bg-background min-h-screen flex">       
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-50 to-slate-100 border-r border-slate-200 shadow-xl transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b">
            <div className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-primary" />
              <span className="text-lg font-bold text-primary">IPMS</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* User info */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <Badge
                  variant="secondary"
                  className={cn("text-xs", getRoleBadgeColor(user.role))}
                >
                  {getRoleIcon(user.role)}
                  <span className="ml-1">{user.role}</span>
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1">
            {userNavigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    active
                      ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50",
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main content area */}
      <div>
        {/* Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-background border-b">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-semibold text-amber-800">
              {userNavigation.find((item) => isActive(item.href))?.name ||
                "Integrated Partner Management System"}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center p-0 text-xs"
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-96">
                <DropdownMenuLabel className="flex items-center justify-between">
                  <span>Notifications</span>
                  {unreadCount > 0 && (
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs px-2"
                        onClick={markAllAsRead}
                      >
                        Mark all read
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 text-xs px-2 text-red-600 hover:text-red-700"
                        onClick={clearAllNotifications}
                      >
                        Clear all
                      </Button>
                    </div>
                  )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.slice(0, 10).map((notification) => (
                      <DropdownMenuItem
                        key={notification.id}
                        className={`flex flex-col items-start p-3 cursor-pointer border-l-2 ${
                          notification.read
                            ? "border-l-transparent bg-gray-50/50"
                            : "border-l-blue-500 bg-blue-50/30"
                        } hover:bg-gray-100 transition-colors`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start justify-between w-full">
                          <div className="flex-1 min-w-0">
                            <div className={`font-medium ${!notification.read ? "text-blue-900" : "text-gray-700"}`}>
                              {notification.title}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              {notification.message}
                            </div>
                            <div className="text-xs text-muted-foreground mt-2 flex items-center gap-2">
                              <span>{notification.createdAt.toLocaleDateString()}</span>
                              {!notification.read && (
                                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                                  New
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </div>
                ) : (
                  <DropdownMenuItem disabled className="text-center py-8">
                    <div className="flex flex-col items-center gap-2">
                      <Bell className="h-8 w-8 text-gray-300" />
                      <span>No notifications</span>
                    </div>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="flex items-center gap-2 text-destructive"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

  {/* Page content */}
  <main className="p-4 mt-0">
          <Outlet />
        </main>
      </div>

      {/* Help Chatbot */}
      <HelpChatbot />
    </div>
  );
};

export default Layout;
