import { Shield } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

export function Header() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { path: "/", label: "Home", active: location === "/" },
    { path: "/single", label: "Single Check", active: location === "/single" },
    { path: "/batch", label: "Batch Check", active: location === "/batch" },
    { path: "/file", label: "File Analysis", active: location === "/file" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`relative z-20 bg-cyber-darkest/60 backdrop-blur-sm border-b border-cyber-purple/10 sticky top-0 transition-all duration-300 ${
      isScrolled ? 'py-2' : 'py-4'
    }`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-center transition-all duration-300 ${
          isScrolled ? 'space-x-0' : 'flex-col space-y-4'
        }`}>
          <Link href="/">
            <div className={`flex items-center space-x-3 cursor-pointer transition-all duration-300 ${
              isScrolled ? 'scale-75 mr-8' : ''
            }`}>
              <div className={`bg-gradient-to-br from-cyber-purple to-cyber-bright rounded-xl flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'w-8 h-8' : 'w-12 h-12'
              }`}>
                <Shield className={`text-white transition-all duration-300 ${
                  isScrolled ? 'text-lg' : 'text-2xl'
                }`} />
              </div>
              {!isScrolled && (
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-cyber-purple-light to-cyber-bright bg-clip-text text-transparent">
                    PhishGuard
                  </h1>
                  <p className="text-sm text-gray-400">Advanced URL Detection</p>
                </div>
              )}
            </div>
          </Link>
          
          <nav className={`glass-nav rounded-2xl transition-all duration-300 ${
            isScrolled ? 'px-4 py-2' : 'px-8 py-4'
          }`}>
            <div className="flex space-x-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <button 
                    className={`rounded-xl font-medium transition-all duration-300 ${
                      isScrolled ? 'px-3 py-2 text-sm' : 'px-6 py-3'
                    } ${
                      item.active 
                        ? 'bg-cyber-purple/30 text-cyber-bright shadow-lg shadow-cyber-purple/20' 
                        : 'text-gray-300 hover:text-cyber-bright hover:bg-cyber-purple/10'
                    }`}
                  >
                    {isScrolled ? item.label.split(' ')[0] : item.label}
                  </button>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
