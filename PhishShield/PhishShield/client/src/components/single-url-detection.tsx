import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Search, Shield, AlertTriangle, Clock, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { singleUrlRequestSchema, type SingleUrlRequest } from "@shared/schema";
import type { UrlAnalysis } from "@shared/schema";

export function SingleUrlDetection() {
  const [result, setResult] = useState<UrlAnalysis | null>(null);
  const { toast } = useToast();

  const form = useForm<SingleUrlRequest>({
    resolver: zodResolver(singleUrlRequestSchema),
    defaultValues: {
      url: "",
    },
  });

  const analyzeMutation = useMutation({
    mutationFn: async (data: SingleUrlRequest) => {
      const response = await apiRequest("POST", "/api/analyze/single", data);
      return response.json() as Promise<UrlAnalysis>;
    },
    onSuccess: (data) => {
      setResult(data);
      toast({
        title: "Analysis Complete",
        description: `URL analyzed as ${data.isPhishing ? 'PHISHING' : 'SAFE'} with ${data.confidence}% confidence`,
      });
    },
    onError: (error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: SingleUrlRequest) => {
    analyzeMutation.mutate(data);
  };

  const getThreatColor = (threatLevel: string, isPhishing: boolean) => {
    if (!isPhishing) return "text-green-400";
    switch (threatLevel) {
      case "critical": return "text-red-500";
      case "high": return "text-red-400";
      case "medium": return "text-yellow-400";
      default: return "text-green-400";
    }
  };

  const getThreatBadgeVariant = (threatLevel: string, isPhishing: boolean) => {
    if (!isPhishing) return "default";
    switch (threatLevel) {
      case "critical": return "destructive";
      case "high": return "destructive";
      case "medium": return "secondary";
      default: return "default";
    }
  };

  return (
    <div className="glass-morphism rounded-3xl p-12 mb-16 section-card animate-slide-up border border-cyber-purple/20">
      <div className="text-center mb-10">
        <h3 className="text-4xl font-bold mb-6 text-white">Single URL Detection</h3>
        <p className="text-xl text-gray-300">Analyze individual URLs for phishing threats and malicious content</p>
      </div>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      {...field}
                      type="url"
                      placeholder="Enter URL to analyze (e.g., https://example.com)"
                      className="bg-cyber-darker/80 border-cyber-purple/30 text-white placeholder-gray-400 input-glow h-14 text-lg"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={analyzeMutation.isPending}
              className="bg-gradient-to-r from-cyber-purple to-cyber-electric px-8 py-4 h-14 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyber-purple/50 transition-all glow-effect"
            >
              {analyzeMutation.isPending ? (
                <>
                  <Clock className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Analyze
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>

      {result && (
        <div className="mt-8">
          <Card className={`bg-cyber-darker/60 border-2 ${
            result.isPhishing ? 'border-red-500/30' : 'border-green-500/30'
          }`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full status-indicator ${
                    result.isPhishing ? 'bg-red-400' : 'bg-green-400'
                  }`} />
                  <Badge 
                    variant={getThreatBadgeVariant(result.threatLevel, result.isPhishing)}
                    className="text-sm font-semibold"
                  >
                    {result.isPhishing ? 'PHISHING DETECTED' : 'SAFE'}
                  </Badge>
                  <span className={`font-semibold ${getThreatColor(result.threatLevel, result.isPhishing)}`}>
                    {result.confidence}% Confidence
                  </span>
                </div>
                <div className="text-sm text-gray-400">
                  Analyzed in {result.analysisTime}ms
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">Threat Level:</span>
                  <span className={`font-medium ${getThreatColor(result.threatLevel, result.isPhishing)}`}>
                    {result.threatLevel.charAt(0).toUpperCase() + result.threatLevel.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">Domain Age:</span>
                  <span className="text-white font-medium">
                    {result.domainAge ? `${Math.floor(result.domainAge / 365)} years` : 'Unknown'}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Lock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">SSL Status:</span>
                  <span className={`font-medium ${result.sslValid ? 'text-green-400' : 'text-red-400'}`}>
                    {result.sslValid ? 'Valid' : 'Invalid'}
                  </span>
                </div>
              </div>

              {result.metadata && (
                <div className="border-t border-cyber-purple/20 pt-4">
                  <div className="text-sm text-gray-400 mb-2">Risk Factors:</div>
                  <div className="flex flex-wrap gap-2">
                    {(result.metadata as any)?.riskFactors?.map((factor: string, index: number) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {factor}
                      </Badge>
                    )) || []}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
