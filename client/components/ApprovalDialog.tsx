import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Clock,
  User,
  Building2,
  Calendar,
  FileText,
  Zap,
  Target,
} from "lucide-react";
import { ReworkReason, Idea } from "@shared/types";
import { getUserById } from "@shared/demo-data";
import { cn } from "@/lib/utils";
import DocumentUpload from "@/components/DocumentUpload";

interface ApprovalDialogProps {
  idea: Idea;
  isOpen: boolean;
  isSubmitting: boolean;
  onApprove: (comment?: string, attachments?: File[]) => void;
  onRework: (reason: ReworkReason, details: string, comment?: string, attachments?: File[]) => void;
  onCancel: () => void;
}

const ApprovalDialog: React.FC<ApprovalDialogProps> = ({
  idea,
  isOpen,
  isSubmitting,
  onApprove,
  onRework,
  onCancel,
}) => {
  const [action, setAction] = useState<"approve" | "rework" | null>(null);
  const [comment, setComment] = useState("");
  const [reworkReason, setReworkReason] = useState<ReworkReason | "">("");
  const [reworkDetails, setReworkDetails] = useState("");
  // DocumentUpload returns an array of DocumentFile objects; keep generic any[] to accept them
  const [attachments, setAttachments] = useState<any[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const reworkReasons: ReworkReason[] = [
    "Missing Details",
    "Incorrect Data",
    "Scope Clarification Needed",
    "Others",
  ];

  const validateReworkForm = () => {
    const newErrors: Record<string, string> = {};

    if (!reworkReason) {
      newErrors.reworkReason = "Please select a reason for rework";
    }

    if (!reworkDetails.trim()) {
      newErrors.reworkDetails = "Please provide rework details";
    } else if (reworkDetails.trim().length < 10) {
      newErrors.reworkDetails = "Rework details must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (action === "approve") {
      onApprove(comment || undefined, attachments.length > 0 ? attachments : undefined);
    } else if (action === "rework") {
      if (validateReworkForm()) {
        onRework(reworkReason as ReworkReason, reworkDetails, comment, attachments.length > 0 ? attachments : undefined);
      }
    }
  };

  const resetForm = () => {
    setAction(null);
    setComment("");
    setReworkReason("");
    setReworkDetails("");
    setAttachments([]);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onCancel();
  };

  const formatDate = (date: any) => {
    if (!date) return "N/A";
    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      return dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Invalid Date";
    }
  };

  const pmoUser = idea.assignedToPMO ? getUserById(idea.assignedToPMO) : null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-6">
          <DialogTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              <FileText className="w-5 h-5" />
            </div>
            Approach Note Review
          </DialogTitle>
          <DialogDescription className="text-base">
            Review and take action on the approach note created by the Business
            PMO team
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Idea Overview Card */}
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 border border-blue-200 rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {idea.title}
                  </h3>
                  <Badge
                    variant="outline"
                    className="font-mono text-xs bg-white"
                  >
                    {idea.interactionId}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Building2 className="w-4 h-4" />
                    <span>Partner: {idea.partnerName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Expected: {formatDate(idea.expectedEndDate)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Target className="w-4 h-4" />
                    <span>Category: {idea.category}</span>
                  </div>
                  {pmoUser && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <User className="w-4 h-4" />
                      <span>PMO: {pmoUser.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ROI & Benefit Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                <h4 className="font-semibold text-slate-800">ROI Summary</h4>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">{idea.roi}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-green-500" />
                <h4 className="font-semibold text-slate-800">Detailed ROI</h4>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">{idea.roiOfIdea}</p>
              </div>
            </div>
          </div>

          {/* Special Notes */}
          {idea.specialNotes && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-blue-500" />
                <h4 className="font-semibold text-slate-800">Special Notes</h4>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-slate-700">{idea.specialNotes}</p>
              </div>
            </div>
          )}

          {/* Approach Note */}
          {idea.approachNote && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-500" />
                  <h4 className="font-semibold text-slate-800">
                    PMO Approach Note
                  </h4>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>Version {idea.approachNote.version}</span>
                  <span>•</span>
                  <span>
                    Created: {formatDate(idea.approachNote.createdAt)}
                  </span>
                  {idea.approachNote.sentForSignoffAt && (
                    <>
                      <span>•</span>
                      <span>
                        Submitted:{" "}
                        {formatDate(idea.approachNote.sentForSignoffAt)}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-5">
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {idea.approachNote.content}
                </p>
              </div>
            </div>
          )}

          <Separator className="my-6" />

          {/* Action Selection */}
          {!action && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-primary" />
                <h4 className="text-lg font-semibold">Choose Your Action</h4>
              </div>

              <div className="grid gap-4">
                <button
                  onClick={() => setAction("approve")}
                  className="group p-6 text-left border-2 border-green-200 hover:border-green-400 hover:bg-green-50 rounded-xl transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-green-100 group-hover:bg-green-200 rounded-lg transition-colors">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-semibold text-green-800 text-lg">
                        Approve Approach Note
                      </h5>
                      <p className="text-sm text-green-700">
                        Approve the approach note and proceed to JIRA CR
                        creation. This will move the idea to implementation
                        phase.
                      </p>
                      <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                        <span>Next: JIRA CR Creation</span>
                        <span>→</span>
                        <span>Implementation</span>
                      </div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setAction("rework")}
                  className="group p-6 text-left border-2 border-orange-200 hover:border-orange-400 hover:bg-orange-50 rounded-xl transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-orange-100 group-hover:bg-orange-200 rounded-lg transition-colors">
                      <RotateCcw className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="space-y-2">
                      <h5 className="font-semibold text-orange-800 text-lg">
                        Request Rework
                      </h5>
                      <p className="text-sm text-orange-700">
                        Send back to PMO for revision with specific feedback.
                        The approach note will be updated based on your
                        requirements.
                      </p>
                      <div className="flex items-center gap-2 text-xs text-orange-600 font-medium">
                        <span>Next: PMO Revision</span>
                        <span>→</span>
                        <span>Re-submission</span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Approval Form */}
          {action === "approve" && (
            <div className="space-y-6">
              <Alert className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <AlertDescription className="text-green-800 font-medium">
                  🎉 You are approving this approach note. A JIRA CR will be
                  created automatically and the idea will move to the
                  implementation phase.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <Label
                  htmlFor="approve-comment"
                  className="text-base font-medium"
                >
                  Additional Comments{" "}
                  <span className="text-slate-500 font-normal">(Optional)</span>
                </Label>
                <Textarea
                  id="approve-comment"
                  placeholder="Any additional feedback, requirements, or comments for the implementation team..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
                <p className="text-xs text-slate-500">
                  These comments will be included in the JIRA ticket and shared
                  with the implementation team.
                </p>
              </div>
            </div>
          )}

          {/* Rework Form */}
          {action === "rework" && (
            <div className="space-y-6">
              <Alert className="border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
                <RotateCcw className="h-5 w-5 text-orange-600" />
                <AlertDescription className="text-orange-800 font-medium">
                  ⏪ You are requesting rework. The approach note will be sent
                  back to the PMO team for revision with your specific feedback.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <Label
                  htmlFor="rework-reason"
                  className="text-base font-medium"
                >
                  Reason for Rework <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={reworkReason}
                  onValueChange={(value: ReworkReason) =>
                    setReworkReason(value)
                  }
                >
                  <SelectTrigger
                    className={cn(
                      "h-12 text-base",
                      errors.reworkReason &&
                        "border-red-400 focus:border-red-400",
                    )}
                  >
                    <SelectValue placeholder="Select a reason for requesting rework" />
                  </SelectTrigger>
                  <SelectContent>
                    {reworkReasons.map((reason) => (
                      <SelectItem key={reason} value={reason} className="py-3">
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.reworkReason && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.reworkReason}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="rework-details"
                  className="text-base font-medium"
                >
                  Detailed Feedback <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="rework-details"
                  placeholder="Please provide specific details about what needs to be changed, added, or clarified in the approach note..."
                  value={reworkDetails}
                  onChange={(e) => setReworkDetails(e.target.value)}
                  className={cn(
                    "min-h-[120px] resize-none text-base",
                    errors.reworkDetails &&
                      "border-red-400 focus:border-red-400",
                  )}
                  maxLength={500}
                />
                {errors.reworkDetails && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.reworkDetails}
                  </p>
                )}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Be specific to help the PMO team address your concerns
                    effectively
                  </span>
                  <span>{reworkDetails.length}/500 characters</span>
                </div>
              </div>

              <div className="space-y-3">
                <Label
                  htmlFor="rework-comment"
                  className="text-base font-medium"
                >
                  Additional Comments{" "}
                  <span className="text-slate-500 font-normal">(Optional)</span>
                </Label>
                <Textarea
                  id="rework-comment"
                  placeholder="Any additional context, suggestions, or timeline considerations..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="min-h-[80px] resize-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Document Attachments - Always visible when action is selected */}
        {action && (
          <div className="space-y-4">
            <Separator />
            <div className="space-y-3">
              <Label className="text-base font-medium flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Supporting Documents
                <span className="text-slate-500 font-normal">(Optional)</span>
              </Label>
              <p className="text-sm text-slate-600">
                Attach relevant documents to support your {action === "approve" ? "approval" : "rework request"}
              </p>
              <DocumentUpload
                maxFiles={3}
                maxSizePerFile={5 * 1024 * 1024} // 5MB
                onFilesChange={(files) => setAttachments(files)}
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t">
          <div className="flex gap-3">
            {action && (
              <Button
                variant="outline"
                onClick={() => setAction(null)}
                disabled={isSubmitting}
                className="px-6"
              >
                ← Back
              </Button>
            )}
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-6"
            >
              Cancel
            </Button>
          </div>

          {action && (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={cn(
                "px-8 py-2.5 font-medium",
                action === "approve"
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-orange-600 hover:bg-orange-700",
              )}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {action === "approve" ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Approve & Create CR
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      Request Rework
                    </>
                  )}
                </div>
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApprovalDialog;
