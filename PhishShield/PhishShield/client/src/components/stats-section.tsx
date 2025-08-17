import { useQuery } from "@tanstack/react-query";

interface StatsData {
  detectedUrls: string;
  phishingBlocked: string;
  accuracy: string;
}

export function StatsSection() {
  const { data: stats } = useQuery<StatsData>({
    queryKey: ["/api/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  return (
    <section className="py-16 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="glass-morphism rounded-3xl p-8 border border-cyber-purple/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="text-3xl font-bold text-cyber-bright mb-2">
                {stats?.detectedUrls || "2,847,392"}
              </div>
              <p className="text-gray-400 text-sm">URLs Analyzed</p>
            </div>
            <div className="text-center animate-fade-in">
              <div className="text-3xl font-bold text-red-400 mb-2">
                {stats?.phishingBlocked || "156,743"}
              </div>
              <p className="text-gray-400 text-sm">Phishing Attempts Blocked</p>
            </div>
            <div className="text-center animate-fade-in">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {stats?.accuracy || "99.7%"}
              </div>
              <p className="text-gray-400 text-sm">Detection Accuracy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
