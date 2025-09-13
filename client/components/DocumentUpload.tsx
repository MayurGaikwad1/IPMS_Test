import React, { useState, useRef } from "react";
import { DocumentFile as SharedDocumentFile } from "@shared/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  File,
  FileText,
  Image,
  X,
  CheckCircle,
  AlertCircle,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentUploadProps {
  onFilesChange?: (files: SharedDocumentFile[]) => void;
  maxFiles?: number;
  maxSizePerFile?: number; // in bytes
  acceptedFileTypes?: string[];
  disabled?: boolean;
  description? : string;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
  onFilesChange,
  maxFiles = 5,
  maxSizePerFile = 10 * 1024 * 1024, // 10MB
  acceptedFileTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain",
    "image/jpeg",
    "image/png",
    "image/gif",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "message/rfc822", // Email files (.eml)
    "application/vnd.ms-outlook", // Outlook email files (.msg)
    "text/email", // Email text files
  ],
  disabled = false,
  description,
}) => {
  const [files, setFiles] = useState<SharedDocumentFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) {
      return <Image className="w-4 h-4" />;
    } else if (fileType === "application/pdf") {
      return <FileText className="w-4 h-4 text-red-500" />;
    } else if (fileType.includes("word") || fileType.includes("document")) {
      return <FileText className="w-4 h-4 text-blue-500" />;
    } else if (fileType.includes("excel") || fileType.includes("spreadsheet")) {
      return <FileText className="w-4 h-4 text-green-500" />;
    } else if (
      fileType.includes("email") ||
      fileType.includes("rfc822") ||
      fileType.includes("outlook")
    ) {
      return <FileText className="w-4 h-4 text-purple-500" />;
    }
    return <File className="w-4 h-4" />;
  };

  const validateFile = (file: File): string | null => {
    if (!acceptedFileTypes.includes(file.type)) {
      return "File type not supported";
    }
    if (file.size > maxSizePerFile) {
      return `File size exceeds ${formatFileSize(maxSizePerFile)}`;
    }
    return null;
  };

  const simulateUpload = async (fileId: string): Promise<void> => {
    const updateProgress = (progress: number) => {
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, uploadProgress: progress } : f,
        ),
      );
    };

    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      updateProgress(progress);
    }

    // Mark as completed
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId
          ? { ...f, status: "completed", uploadedAt: new Date() }
          : f,
      ),
    );
  };

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles || disabled) return;

  const newFiles: SharedDocumentFile[] = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];

      if (files.length + newFiles.length >= maxFiles) {
        break;
      }

      const validationError = validateFile(file);

  const documentFile: SharedDocumentFile = {
        id: `file-${Date.now()}-${i}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadProgress: 0,
  status: validationError ? "error" : "uploading",
        file,
      };

      newFiles.push(documentFile);

      // Start upload simulation if valid
      if (!validationError) {
        simulateUpload(documentFile.id);
      }
    }

    const updatedFiles = [...files, ...newFiles];
  setFiles(updatedFiles);
  // Stamp uploadedBy is left for the caller; parent can set uploadedBy when persisting.
  onFilesChange?.(updatedFiles.map((f) => ({ ...f } as SharedDocumentFile)));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter((f) => f.id !== fileId);
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
  };

  const openFileDialog = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      <Card className={cn("transition-colors", isDragOver && "border-primary")}>
        <CardContent className="p-6">
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-all",
              isDragOver
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25",
              disabled && "opacity-50 cursor-not-allowed",
            )}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={openFileDialog}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium">
                  Drop files here or click to browse
                </p>
                <p className="text-sm text-muted-foreground">
                  {description
                    ? description
                    : "Support for PDF, DOC, DOCX, TXT, XLS, XLSX, images, and email attachments"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Maximum {maxFiles} files, {formatFileSize(maxSizePerFile)} per file
                </p>
              </div>
              <Button variant="outline" disabled={disabled}>
                <Upload className="w-4 h-4 mr-2" />
                Select Files
              </Button>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={acceptedFileTypes.join(",")}
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
            disabled={disabled}
            aria-label="Select files to upload"
          />
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Uploaded Documents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-3 p-3 border rounded-lg"
              >
                <div className="flex-shrink-0">{getFileIcon(file.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate">{file.name}</p>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          file.status === "completed"
                            ? "default"
                            : file.status === "error"
                              ? "destructive"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {file.status === "completed" && (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        )}
                        {file.status === "error" && (
                          <AlertCircle className="w-3 h-3 mr-1" />
                        )}
                        {file.status === "completed"
                          ? "Uploaded"
                          : file.status === "error"
                            ? "Error"
                            : "Uploading"}
                      </Badge>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeFile(file.id)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(file.size)}
                    </p>
                    {file.status === "completed" && (
                      <Button size="sm" variant="ghost">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    )}
                  </div>
                  {file.status === "uploading" && (
                    <Progress value={file.uploadProgress} className="mt-2" />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DocumentUpload;
