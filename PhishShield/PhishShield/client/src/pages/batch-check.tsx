import { BackgroundAnimations } from "@/components/background-animations";
import { Header } from "@/components/header";
import { BatchUrlCheck } from "@/components/batch-url-check";

export default function BatchCheck() {
  return (
    <>
      <BackgroundAnimations />
      <div className="content-wrapper min-h-screen">
        <Header />
        
        <main className="py-12 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyber-purple-light to-cyber-bright bg-clip-text text-transparent">
                Batch URL Analysis
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Process multiple URLs simultaneously for comprehensive threat detection and analysis
              </p>
            </div>
            
            <BatchUrlCheck />
          </div>
        </main>
      </div>
    </>
  );
}