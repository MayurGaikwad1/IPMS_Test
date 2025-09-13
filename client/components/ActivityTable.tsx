import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { Idea, IdeaStatus } from "@shared/types";
import { getUserById } from "@shared/demo-data";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface ActivityTableProps {
  ideas: Idea[];
  title: string;
  icon: React.ReactNode;
}

const ActivityTable: React.FC<ActivityTableProps> = ({
  ideas,
  title,
  icon,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { refreshData, isLoading, lastUpdated } = useData();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset to page 1 when ideas data changes (section switch)
  React.useEffect(() => {
    setCurrentPage(1);
  }, [ideas.length, title]);

  const calculateAging = (createDate: Date): number => {
    const now = new Date();
    const diffTime = now.getTime() - createDate.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateCurrentStageAging = (idea: Idea): number => {
    if (!idea.stageHistory || !idea.currentStage) return 0;
    const currentStageData = idea.stageHistory[idea.currentStage];
    if (!currentStageData?.startDate) return 0;

    const now = new Date();
    const stageStartTime = currentStageData.startDate.getTime();
    const diffTime = now.getTime() - stageStartTime;
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  const getStatusColor = (status: IdeaStatus) => {
    switch (status) {
      case "Ideas in Conceptualization":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Approach Notes Awaited":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Approval Pending":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "Conceptualization Completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "Rework Required":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  // Sort ideas by newest first (based on creation date), then by partner name
  const sortedIdeas = [...ideas].sort((a, b) => {
    const aCreationDate =
      a.stageHistory && a.stageHistory["Idea Creation"]?.startDate || new Date(0);
    const bCreationDate =
      b.stageHistory && b.stageHistory["Idea Creation"]?.startDate || new Date(0);

    // First sort by creation date (newest first)
    const dateComparison = bCreationDate.getTime() - aCreationDate.getTime();
    if (dateComparison !== 0) return dateComparison;

  // Then by partner name alphabetically, handle undefined/null
  const aPartner = a.partnerName || "";
  const bPartner = b.partnerName || "";
  return aPartner.localeCompare(bPartner);
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedIdeas.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentIdeas = sortedIdeas.slice(startIndex, endIndex);

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  // Get creation date for aging calculation
  const getCreationDate = (idea: Idea): Date => {
    return idea.stageHistory && idea.stageHistory["Idea Creation"]?.startDate || new Date();
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100/50 dark:from-slate-950/50 dark:to-slate-900/30 rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-3 text-lg">
              {icon}
              {title} ({ideas.length})
            </CardTitle>
            {lastUpdated && (
              <div className="text-xs text-muted-foreground mt-1">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => refreshData()}
              disabled={isLoading}
            >
              <RefreshCw
                className={cn("w-4 h-4", isLoading && "animate-spin")}
              />
            </Button>
            {totalPages > 1 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {sortedIdeas.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-[120px] font-semibold">
                      Interaction ID
                    </TableHead>
                    <TableHead className="font-semibold">Details</TableHead>
                    <TableHead className="w-[180px] font-semibold">
                      Partner
                    </TableHead>
                    <TableHead className="w-[140px] font-semibold">
                      Status
                    </TableHead>
                    <TableHead className="w-[120px] font-semibold">
                      Create Date
                    </TableHead>
                    <TableHead className="w-[100px] font-semibold text-center">
                      Total Aging
                    </TableHead>
                    <TableHead className="w-[120px] font-semibold text-center">
                      Current Stage Aging
                    </TableHead>
                    <TableHead className="w-[120px] font-semibold text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentIdeas.map((idea) => {
                    const creationDate = getCreationDate(idea);
                    const totalAging = calculateAging(creationDate);
                    const currentStageAging = calculateCurrentStageAging(idea);

                    // Use interactionId for navigation and as the row key
                    const rowId = idea.interactionId;

                    return (
                      <TableRow
                        key={rowId}
                        className="hover:bg-blue-50/50 cursor-pointer transition-all duration-200 hover:shadow-sm"
                        onClick={() => navigate(`/ideas/${rowId}`)}
                        title="Click to view idea details"
                      >
                        <TableCell className="font-medium">
                          <Badge
                            variant="outline"
                            className="font-mono text-xs"
                          >
                            {idea.interactionId}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium text-sm line-clamp-2">
                              {idea.title}
                            </p>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {idea.roi || idea.benefitDescription}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">
                          {idea.partnerName}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={`text-xs ${getStatusColor(idea.status)}`}
                          >
                            {idea.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">
                          {formatDate(creationDate)}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              totalAging > 30
                                ? "bg-red-100 text-red-800"
                                : totalAging > 14
                                  ? "bg-orange-100 text-orange-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {totalAging}d
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              currentStageAging > 14
                                ? "bg-red-100 text-red-800"
                                : currentStageAging > 7
                                  ? "bg-orange-100 text-orange-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {currentStageAging}d
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {/* Always allow viewing details. If the idea is completed, only show View and no mutations. */}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/ideas/${idea.interactionId}`);
                            }}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-between p-4 border-t bg-muted/20">
                <div className="text-sm text-muted-foreground">
                  Showing {startIndex + 1}-
                  {Math.min(endIndex, sortedIdeas.length)} of{" "}
                  {sortedIdeas.length} items
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                    className="h-8"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>
                  <span className="text-sm px-2">
                    {currentPage} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="h-8"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No items in this category</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ActivityTable;
