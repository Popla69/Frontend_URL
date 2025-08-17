import { BackgroundAnimations } from "@/components/background-animations";
import { Header } from "@/components/header";
import { FileAnalysis } from "@/components/file-analysis";

export default function FileAnalysisPage() {
  return (
    <>
      <BackgroundAnimations />
      <div className="content-wrapper min-h-screen">
        <Header />
        
        <main className="py-12 px-6">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyber-purple-light to-cyber-bright bg-clip-text text-transparent">
                File Analysis
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Upload files containing URLs for comprehensive bulk analysis and threat detection
              </p>
            </div>
            
            <FileAnalysis />
          </div>
        </main>
      </div>
    </>
  );
}