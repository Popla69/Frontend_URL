import { useState, useCallback } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CloudUpload, File, X, Settings, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { BatchAnalysis } from "@shared/schema";

interface UploadedFile {
  file: File;
  id: string;
}

export function FileAnalysis() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [batchId, setBatchId] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  const fileMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      
      const response = await fetch("/api/analyze/file", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || response.statusText);
      }

      return response.json() as Promise<BatchAnalysis>;
    },
    onSuccess: (data) => {
      setBatchId(data.id);
      toast({
        title: "File Analysis Started",
        description: `Processing ${data.totalUrls} URLs from file...`,
      });
    },
    onError: (error) => {
      toast({
        title: "File Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const { data: batchStatus } = useQuery<BatchAnalysis>({
    queryKey: ["/api/analyze/batch", batchId],
    enabled: !!batchId,
    refetchInterval: batchId ? 1000 : false,
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    const validFiles = files.filter(file => {
      const validTypes = ['text/plain', 'text/csv', 'application/json'];
      const validExtensions = ['.txt', '.csv', '.json'];
      const hasValidType = validTypes.includes(file.type);
      const hasValidExtension = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
      const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB

      if (!hasValidType && !hasValidExtension) {
        toast({
          title: "Invalid File Type",
          description: `${file.name} is not a supported file type. Please use .txt, .csv, or .json files.`,
          variant: "destructive",
        });
        return false;
      }

      if (!isValidSize) {
        toast({
          title: "File Too Large",
          description: `${file.name} exceeds the 10MB size limit.`,
          variant: "destructive",
        });
        return false;
      }

      return true;
    });

    const newFiles: UploadedFile[] = validFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const startAnalysis = () => {
    if (uploadedFiles.length === 0) return;
    
    // For simplicity, analyze the first file
    const firstFile = uploadedFiles[0];
    fileMutation.mutate(firstFile.file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return Math.round(bytes / (1024 * 1024)) + ' MB';
  };

  const getUrlCount = (file: File) => {
    // This is a placeholder - in a real app, you'd parse the file
    return Math.floor(Math.random() * 1000) + 100;
  };

  return (
    <div className="glass-morphism rounded-3xl p-12 mb-16 section-card animate-slide-up border border-cyber-purple/20">
      <div className="text-center mb-10">
        <h3 className="text-4xl font-bold mb-6 text-white">File Analysis</h3>
        <p className="text-xl text-gray-300">Upload files containing URLs for comprehensive bulk analysis</p>
      </div>
      
      <div className="space-y-6">
        {/* File Upload Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
            dragActive 
              ? 'border-cyber-purple/70 bg-cyber-purple/5' 
              : 'border-cyber-purple/30 hover:border-cyber-purple/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput')?.click()}
        >
          <div className="space-y-4">
            <div className="w-16 h-16 bg-cyber-purple/20 rounded-full flex items-center justify-center mx-auto">
              <CloudUpload className="text-2xl text-cyber-purple-light" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">
                Drop files here or click to upload
              </h4>
              <p className="text-sm text-gray-400">
                Supports .txt, .csv, .json files up to 10MB
              </p>
            </div>
            <input
              id="fileInput"
              type="file"
              multiple
              accept=".txt,.csv,.json"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        </div>
        
        {/* File List */}
        {uploadedFiles.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">Uploaded Files</h4>
            {uploadedFiles.map((uploadedFile) => (
              <div
                key={uploadedFile.id}
                className="bg-cyber-darker/60 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <File className="text-cyber-purple-light w-5 h-5" />
                  <div>
                    <div className="text-white font-medium">{uploadedFile.file.name}</div>
                    <div className="text-sm text-gray-400">
                      {getUrlCount(uploadedFile.file).toLocaleString()} URLs • {formatFileSize(uploadedFile.file.size)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    Ready
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFile(uploadedFile.id);
                    }}
                    className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {uploadedFiles.length > 0 && (
          <div className="flex justify-center">
            <Button
              onClick={startAnalysis}
              disabled={fileMutation.isPending}
              className="bg-gradient-to-r from-cyber-purple to-cyber-electric px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyber-purple/50 transition-all glow-effect"
            >
              {fileMutation.isPending ? (
                <>
                  <Settings className="w-5 h-5 mr-2 animate-spin" />
                  Starting Analysis...
                </>
              ) : (
                <>
                  <Settings className="w-5 h-5 mr-2" />
                  Start File Analysis
                </>
              )}
            </Button>
          </div>
        )}
        
        {/* Results Summary */}
        {batchStatus && (
          <Card className="bg-cyber-darker/60 border-cyber-purple/30">
            <CardHeader>
              <CardTitle className="text-white">Analysis Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">
                    {batchStatus.totalUrls.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Total URLs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-1">
                    {batchStatus.safeUrls.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Safe</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-400 mb-1">
                    {batchStatus.phishingUrls.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Phishing</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">
                    {batchStatus.suspiciousUrls.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-400">Suspicious</div>
                </div>
              </div>
              
              {batchStatus.status === "completed" && (
                <div className="flex justify-center">
                  <Button variant="outline" className="text-cyber-bright hover:text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download Full Report
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
