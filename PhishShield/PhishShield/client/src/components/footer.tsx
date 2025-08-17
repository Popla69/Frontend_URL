import { Shield } from "lucide-react";
import { Twitter, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-cyber-purple/10 py-12 px-6 mt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="glass-morphism rounded-2xl p-8 border border-cyber-purple/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyber-purple to-cyber-bright rounded-lg flex items-center justify-center">
                  <Shield className="text-white text-xl" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyber-purple-light to-cyber-bright bg-clip-text text-transparent">
                    PhishGuard
                  </h1>
                </div>
              </div>
              <p className="text-gray-400 mb-4 max-w-md text-sm">
                Advanced AI-powered phishing detection system protecting millions of users worldwide from cyber threats.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-cyber-bright transition-colors">
                  <Twitter className="text-lg" />
                </a>
                <a href="#" className="text-gray-400 hover:text-cyber-bright transition-colors">
                  <Github className="text-lg" />
                </a>
                <a href="#" className="text-gray-400 hover:text-cyber-bright transition-colors">
                  <Linkedin className="text-lg" />
                </a>
              </div>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-4">Product</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">API Documentation</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Enterprise</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold text-white mb-4">Support</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-cyber-bright transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-cyber-purple/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2024 PhishGuard. All rights reserved.</p>
            <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
              <a href="#" className="hover:text-cyber-bright transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyber-bright transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyber-bright transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
