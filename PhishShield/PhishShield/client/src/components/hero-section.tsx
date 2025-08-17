import { Link } from "wouter";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section relative py-20 px-6">
      <div className="container mx-auto text-center">
        <div className="animate-slide-up">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyber-purple-light to-cyber-bright bg-clip-text text-transparent">
            Detect Phishing URLs
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Advanced AI-powered detection system to identify malicious URLs, protect your digital assets, and secure your online presence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/single">
              <button className="bg-gradient-to-r from-cyber-purple to-cyber-electric px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyber-purple/50 transition-all glow-effect">
                Start Detection
              </button>
            </Link>
            <button 
              onClick={() => scrollToSection('features')}
              className="border border-cyber-purple text-cyber-purple-light px-8 py-4 rounded-lg font-semibold hover:bg-cyber-purple/10 transition-all"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
