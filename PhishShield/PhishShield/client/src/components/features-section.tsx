import { Brain, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Detection",
    description: "Advanced machine learning algorithms trained on millions of phishing attempts for accurate threat identification."
  },
  {
    icon: Clock,
    title: "Real-Time Analysis",
    description: "Instant URL analysis with results delivered in milliseconds using our distributed processing network."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Enterprise-grade security with encrypted data transmission and zero-log policy for maximum privacy."
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-4 text-white">Advanced Detection Features</h3>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Powered by machine learning and real-time threat intelligence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="glass-morphism rounded-2xl p-8 section-card border border-cyber-purple/10">
              <div className="w-12 h-12 bg-gradient-to-br from-cyber-purple to-cyber-bright rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-white text-xl" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{feature.title}</h4>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
