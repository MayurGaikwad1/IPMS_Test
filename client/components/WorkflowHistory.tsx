import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  CheckCircle,
  Clock,
  FileText,
  Lightbulb,
  GitBranch,
  Activity,
  User,
  MessageSquare,
  RotateCcw,
  Calendar,
  Zap,
} from "lucide-react";
import { Idea, WorkflowStage, ApprovalAction } from "@shared/types";
import { getUserById } from "@shared/demo-data";
import { cn } from "@/lib/utils";

interface WorkflowHistoryProps {
  idea: Idea;
  className?: string;
}

const WorkflowHistory: React.FC<WorkflowHistoryProps> = ({
  idea,
  className,
}) => {
  const formatDate = (date: any) => {
    if (!date) return "Not started";
    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      return dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Invalid Date";
    }
  };

  const getStageIcon = (
    stage: WorkflowStage,
    isCompleted: boolean,
    isCurrent: boolean,
  ) => {
    const iconClass = cn(
      "w-5 h-5",
      isCompleted
        ? "text-green-600"
        : isCurrent
          ? "text-blue-600"
          : "text-gray-400",
    );

    switch (stage) {
      case "Idea Creation":
        return <Lightbulb className={iconClass} />;
      case "Review & Approach Note Creation":
        return <FileText className={iconClass} />;
      case "Signoff":
        return <CheckCircle className={iconClass} />;
      case "JIRA CR Creation":
        return <GitBranch className={iconClass} />;
      case "CR Tracking":
        return <Activity className={iconClass} />;
      default:
        return <Clock className={iconClass} />;
    }
  };

  const getStageStatus = (stage: WorkflowStage) => {
    const stageData = idea.stageHistory[stage];
    const isCurrent = idea.currentStage === stage;
    const isCompleted = stageData?.endDate;

    return {
      isCompleted,
      isCurrent,
      startDate: stageData?.startDate,
      endDate: stageData?.endDate,
    };
  };

  const getDuration = (startDate?: Date, endDate?: Date) => {
    if (!startDate) return null;
    const end = endDate || new Date();
    const start = new Date(startDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Same day";
    return `${diffDays} day${diffDays !== 1 ? "s" : ""}`;
  };

  const stages: WorkflowStage[] = [
    "Idea Creation",
    "Review & Approach Note Creation",
    "Signoff",
    "JIRA CR Creation",
    "CR Tracking",
  ];

  const creator = getUserById(idea.createdBy);
  const pmoUser = idea.assignedToPMO ? getUserById(idea.assignedToPMO) : null;

  return (
    <Card className={cn("", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Workflow Timeline
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current Status */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                {getStageIcon(idea.currentStage, false, true)}
              </div>
              <div>
                <h3 className="font-semibold text-blue-900">Current Stage</h3>
                <p className="text-blue-700">{idea.currentStage}</p>
              </div>
            </div>
            <Badge
              variant="outline"
              className="bg-blue-100 text-blue-800 border-blue-300"
            >
              {idea.status}
            </Badge>
          </div>
        </div>

        {/* Stage Timeline */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Progress Timeline
          </h4>

          <div className="relative">
            {stages.map((stage, index) => {
              const status = getStageStatus(stage);
              const isLast = index === stages.length - 1;

              return (
                <div
                  key={stage}
                  className="relative flex items-start gap-4 pb-6"
                >
                  {/* Timeline Line */}
                  {!isLast && (
                    <div className="absolute left-6 top-12 w-0.5 h-full bg-gradient-to-b from-gray-300 to-gray-200" />
                  )}

                  {/* Stage Icon */}
                  <div
                    className={cn(
                      "flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center",
                      status.isCompleted
                        ? "bg-green-100 border-green-300"
                        : status.isCurrent
                          ? "bg-blue-100 border-blue-300"
                          : "bg-gray-100 border-gray-300",
                    )}
                  >
                    {getStageIcon(stage, !!status.isCompleted, status.isCurrent)}
                  </div>

                  {/* Stage Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900">{stage}</h5>
                      {status.isCompleted && (
                        <Badge
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-300"
                        >
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                      {status.isCurrent && !status.isCompleted && (
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-300"
                        >
                          <Clock className="w-3 h-3 mr-1" />
                          In Progress
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      {status.startDate && (
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3" />
                          <span>Started: {formatDate(status.startDate)}</span>
                        </div>
                      )}

                      {status.endDate && (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          <span>Completed: {formatDate(status.endDate)}</span>
                        </div>
                      )}

                      {status.startDate && (
                        <div className="flex items-center gap-2">
                          <Zap className="w-3 h-3 text-amber-500" />
                          <span>
                            Duration:{" "}
                            {getDuration(status.startDate, status.endDate)}
                          </span>
                        </div>
                      )}

                      {/* Stage-specific details */}
                      {stage === "Idea Creation" && creator && (
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                          <User className="w-3 h-3" />
                          <span>Created by: {creator.name}</span>
                        </div>
                      )}

                      {stage === "Review & Approach Note Creation" &&
                        pmoUser && (
                          <div className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                            <User className="w-3 h-3" />
                            <span>Assigned PMO: {pmoUser.name}</span>
                          </div>
                        )}

                      {stage === "JIRA CR Creation" && idea.jiraTicketId && (
                        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded">
                          <GitBranch className="w-3 h-3" />
                          <span>JIRA Ticket: {idea.jiraTicketId}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Approval History */}
        {idea.approvalHistory && idea.approvalHistory.length > 0 && (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Approval History
            </h4>

            <div className="space-y-3">
              {idea.approvalHistory.map((approval) => {
                const approver = getUserById(approval.createdBy);

                return (
                  <div
                    key={approval.id}
                    className={cn(
                      "border rounded-lg p-4",
                      approval.action === "approved"
                        ? "border-green-200 bg-green-50"
                        : "border-orange-200 bg-orange-50",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0">
                        {approval.action === "approved" ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <RotateCcw className="w-5 h-5 text-orange-600" />
                        )}
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900">
                              {approval.action === "approved"
                                ? "Approved"
                                : "Rework Requested"}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              v{approval.approachNoteVersion}
                            </Badge>
                          </div>
                          <span className="text-xs text-gray-500">
                            {formatDate(approval.createdAt)}
                          </span>
                        </div>

                        {approver && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Avatar className="w-5 h-5">
                              <AvatarImage
                                src={approver.avatar}
                                alt={approver.name}
                              />
                              <AvatarFallback className="text-xs">
                                {approver.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span>by {approver.name}</span>
                          </div>
                        )}

                        {approval.comment && (
                          <div className="bg-white border rounded p-3 mt-2">
                            <p className="text-sm text-gray-700">
                              {approval.comment}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">
              {idea.approvalHistory?.length || 0}
            </div>
            <div className="text-xs text-gray-600">Approval Actions</div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">
              {getDuration(idea.stageHistory["Idea Creation"]?.startDate) ||
                "0 days"}
            </div>
            <div className="text-xs text-gray-600">Total Duration</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkflowHistory;
