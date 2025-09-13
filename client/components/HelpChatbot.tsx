import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Lightbulb,
  FileText,
  CheckSquare,
  Building2,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  type: "bot" | "user";
  message: string;
  timestamp: Date;
}

const HelpChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      type: "bot",
      message:
        "Hi! I'm your IPMS assistant. I can help you understand the idea submission and workflow process. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickActions = [
    { text: "How to create an idea?", icon: <Lightbulb className="w-4 h-4" /> },
    {
      text: "What is the approval process?",
      icon: <CheckSquare className="w-4 h-4" />,
    },
    {
      text: "How to track JIRA tickets?",
      icon: <Building2 className="w-4 h-4" />,
    },
    { text: "Role-based permissions", icon: <User className="w-4 h-4" /> },
  ];

  const botResponses: { [key: string]: string } = {
    "create idea":
      "To create an idea: 1) Click 'Create Idea' in navigation 2) Fill in ROI, detailed description, partner name 3) Set expected delivery date 4) Upload supporting documents 5) Submit for PMO review",
    "approval process":
      "The approval process: Idea Creation → PMO Review & Approach Note → SAM Signoff → JIRA CR Creation → Development Tracking. Each stage has specific timelines and requirements.",
    jira: "JIRA tracking shows: 1) All development tickets 2) Current status (BRD, SIT, Deployment, Production) 3) Aging information 4) Assignee details. Use filters to find specific tickets.",
    roles:
      "Role permissions: Sales Account Managers (create ideas, approve approach notes), Business PMO (review ideas, create approach notes), System Admin (full access, user management).",
    workflow:
      "The complete workflow: 1) SAM creates idea 2) PMO reviews and creates approach note 3) SAM reviews and approves 4) PMO creates JIRA ticket 5) Development team implements 6) Track through JIRA until production deployment.",
    documents:
      "Document upload supports: PDF, DOC, DOCX, XLS, XLSX, images, and email attachments. Max 5 files, 10MB each. Drag & drop or click to browse.",
    partner:
      "Partner management: Select from predefined partners or contact admin to add new ones. Each idea must be associated with a partner organization.",
    dashboard:
      "Dashboard sections: Total Open Cases (all non-completed), Ideas in Conceptualization, Approach Notes Awaited, Approval Pending, Conceptualization Completed. Click any section to view details.",
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      message: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Generate bot response
    setTimeout(() => {
      const lowercaseInput = inputMessage.toLowerCase();
      let botResponse =
        "I understand you're asking about that. Here are some helpful resources: 1) Check the navigation menu for different sections 2) Use the dashboard to see workflow stages 3) Contact your supervisor for specific guidance 4) Check the user guide in settings.";

      // Find matching response
      for (const [key, response] of Object.entries(botResponses)) {
        if (lowercaseInput.includes(key)) {
          botResponse = response;
          break;
        }
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        message: botResponse,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 1000);

    setInputMessage("");
  };

  const handleQuickAction = (text: string) => {
    setInputMessage(text);
    handleSendMessage();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 z-50"
          size="sm"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 left-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col border-2 border-blue-200">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg p-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bot className="w-5 h-5" />
                IPMS Assistant
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-blue-100">Online</span>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50 to-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.type === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {message.type === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[280px] p-3 rounded-lg text-sm",
                      message.type === "user"
                        ? "bg-blue-500 text-white rounded-br-none"
                        : "bg-white border border-gray-200 rounded-bl-none shadow-sm",
                    )}
                  >
                    <p className="mb-1">{message.message}</p>
                    <span
                      className={cn(
                        "text-xs opacity-70",
                        message.type === "user"
                          ? "text-blue-100"
                          : "text-gray-500",
                      )}
                    >
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  {message.type === "user" && (
                    <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="p-3 border-t bg-gray-50">
              <div className="flex flex-wrap gap-2 mb-3">
                {quickActions.map((action, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 text-xs px-2 py-1"
                    onClick={() => handleQuickAction(action.text)}
                  >
                    {action.icon}
                    <span className="ml-1">{action.text}</span>
                  </Badge>
                ))}
              </div>

              {/* Input Area */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className="bg-blue-500 hover:bg-blue-600 px-3"
                  size="sm"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default HelpChatbot;
