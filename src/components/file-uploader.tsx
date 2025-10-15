
"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { UploadCloud, FileText, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface FileUploaderProps {
  onProcess: (fileContent: string) => void;
  isLoading: boolean;
  modelName: string;
  description?: string;
}

export function FileUploader({ onProcess, isLoading, modelName, description }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleProcessFile = () => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onProcess(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center text-2xl">
          Upload Chat Log
        </CardTitle>
        <CardDescription className="text-center">
          <span>
            Please upload a WhatsApp chat log exported as a .txt file. This
            analysis uses the <strong>{modelName}</strong> model.
          </span>
          {description && <span className="block text-xs mt-1">{description}</span>}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          className={`flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed p-12 text-center transition-colors ${
            isDragging ? "border-primary bg-accent" : "border-border"
          }`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">
                Analyzing chat log...
              </p>
            </>
          ) : file ? (
            <div className="flex flex-col items-center space-y-4">
              <FileText className="h-12 w-12 text-primary" />
              <div className="flex items-center gap-2">
                <p className="font-medium">{file.name}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full"
                  onClick={() => setFile(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <>
              <UploadCloud className="h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                Drag and drop a .txt file here, or click to select
              </p>
              <Button
                variant="outline"
                onClick={() => inputRef.current?.click()}
              >
                Select File
              </Button>
              <Input
                ref={inputRef}
                type="file"
                className="hidden"
                onChange={handleFileChange}
                accept=".txt"
              />
            </>
          )}
        </div>
        <Button
          className="w-full"
          onClick={handleProcessFile}
          disabled={!file || isLoading}
        >
          {isLoading ? "Analyzing..." : "Analyze Chat"}
        </Button>
      </CardContent>
    </Card>
  );
}
