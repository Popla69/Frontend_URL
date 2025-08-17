import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Zap, Clock, Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { batchUrlRequestSchema, type BatchUrlRequest } from "@shared/schema";
import type { BatchAnalysis } from "@shared/schema";

export function BatchUrlCheck() {
  const [batchId, setBatchId] = useState<string | null>(null);
  const [urlCount, setUrlCount] = useState(0);
  const { toast } = useToast();

  const form = useForm<{ urls: string }>({
    defaultValues: {
      urls: "",
    },
  });

  const watchedUrls = form.watch("urls");

  useEffect(() => {
    const urls = watchedUrls
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line && (line.startsWith('http://') || line.startsWith('https://')));
    setUrlCount(urls.length);
  }, [watchedUrls]);

  const batchMutation = useMutation({
    mutationFn: async (data: { urls: string }) => {
      const urls = data.urls
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line && (line.startsWith('http://') || line.startsWith('https://')));
      
      const response = await apiRequest("POST", "/api/analyze/batch", { urls });
      return response.json() as Promise<BatchAnalysis>;
    },
    onSuccess: (data) => {
      setBatchId(data.id);
      toast({
        title: "Batch Analysis Started",
        description: `Processing ${data.totalUrls} URLs...`,
      });
    },
    onError: (error) => {
      toast({
        title: "Batch Analysis Failed",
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

  const onSubmit = (data: { urls: string }) => {
    batchMutation.mutate(data);
  };

  const getProgress = () => {
    if (!batchStatus) return 0;
    return Math.round((batchStatus.processedUrls / batchStatus.totalUrls) * 100);
  };

  return (
    <div className="glass-morphism rounded-3xl p-12 mb-16 section-card animate-slide-up border border-cyber-purple/20">
      <div className="text-center mb-10">
        <h3 className="text-4xl font-bold mb-6 text-white">Batch URL Analysis</h3>
        <p className="text-xl text-gray-300">Analyze multiple URLs simultaneously for efficient threat detection</p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="urls"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-300">
                  Enter URLs (one per line)
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={8}
                    placeholder="https://example1.com&#10;https://example2.com&#10;https://suspicious-site.net&#10;..."
                    className="bg-cyber-darker/80 border-cyber-purple/30 text-white placeholder-gray-400 input-glow resize-none"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-400">
              <span className="font-medium">{urlCount}</span> URLs entered • Max 100 URLs per batch
            </div>
            <Button
              type="submit"
              disabled={batchMutation.isPending || urlCount === 0}
              className="bg-gradient-to-r from-cyber-purple to-cyber-electric px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyber-purple/50 transition-all glow-effect"
            >
              {batchMutation.isPending ? (
                <>
                  <Clock className="w-5 h-5 mr-2 animate-spin" />
                  Starting Analysis...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 mr-2" />
                  Analyze Batch
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      {batchStatus && (
        <Card className="bg-cyber-darker/60 border-cyber-purple/30 mt-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-white">
              <span>Analysis Progress</span>
              <span className="text-sm text-gray-400">
                {batchStatus.status === "completed" ? "Completed" : "Processing..."}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Progress</span>
                <span>{batchStatus.processedUrls} / {batchStatus.totalUrls}</span>
              </div>
              <Progress 
                value={getProgress()} 
                className="h-2"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-white flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 mr-2 text-white" />
                  {batchStatus.processedUrls}
                </div>
                <div className="text-gray-400">Processed</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-red-400 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 mr-2 text-red-400" />
                  {batchStatus.phishingUrls}
                </div>
                <div className="text-gray-400">Threats Found</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-green-400 flex items-center justify-center">
                  <Shield className="w-6 h-6 mr-2 text-green-400" />
                  {batchStatus.safeUrls}
                </div>
                <div className="text-gray-400">Safe URLs</div>
              </div>
            </div>

            {batchStatus.suspiciousUrls > 0 && (
              <div className="text-center pt-4 border-t border-cyber-purple/20">
                <div className="text-2xl font-bold text-yellow-400 mb-1">
                  {batchStatus.suspiciousUrls}
                </div>
                <div className="text-sm text-gray-400">Suspicious URLs</div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
