import { useEffect, useState } from "react";

const sampleUrls = {
  phishing: [
    'hxxp://paypal-security-update.suspicious-domain.com',
    'hxxp://amazon-account-verification.fake-site.net',
    'hxxp://microsoft-security-alert.malicious-domain.org',
    'hxxp://google-drive-share.phishing-site.com',
    'hxxp://facebook-security-check.fake-domain.net',
    'hxxp://netflix-billing-update.suspicious-site.org',
    'hxxp://apple-id-verification.malicious-domain.com',
    'hxxp://linkedin-security-notice.phishing-site.net'
  ],
  safe: [
    'https://github.com/security/advisories',
    'https://www.google.com/security',
    'https://security.microsoft.com',
    'https://blog.cloudflare.com',
    'https://www.mozilla.org/security',
    'https://aws.amazon.com/security',
    'https://support.apple.com/security',
    'https://www.facebook.com/security'
  ]
};

interface FloatingUrl {
  id: number;
  text: string;
  isPhishing: boolean;
  top: number;
  animationDelay: number;
  animationDuration: number;
}

interface Sparkle {
  id: number;
  left: number;
  top: number;
  size: number;
  animationDelay: number;
}

export function BackgroundAnimations() {
  const [floatingUrls, setFloatingUrls] = useState<FloatingUrl[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    let urlIdCounter = 0;
    let sparkleIdCounter = 0;

    const createFloatingUrl = () => {
      const isPhishing = Math.random() < 0.3;
      const urlArray = isPhishing ? sampleUrls.phishing : sampleUrls.safe;
      const randomUrl = urlArray[Math.floor(Math.random() * urlArray.length)];
      
      const newUrl: FloatingUrl = {
        id: urlIdCounter++,
        text: randomUrl,
        isPhishing,
        top: Math.random() * 100,
        animationDelay: Math.random() * 2,
        animationDuration: 12 + Math.random() * 6
      };

      setFloatingUrls(prev => [...prev, newUrl]);

      // Remove URL after animation completes
      setTimeout(() => {
        setFloatingUrls(prev => prev.filter(url => url.id !== newUrl.id));
      }, 18000);
    };

    const createSparkle = () => {
      const newSparkle: Sparkle = {
        id: sparkleIdCounter++,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        animationDelay: Math.random() * 3
      };

      setSparkles(prev => [...prev, newSparkle]);

      // Remove sparkle after animation
      setTimeout(() => {
        setSparkles(prev => prev.filter(sparkle => sparkle.id !== newSparkle.id));
      }, 3000);
    };

    // Create floating URLs continuously
    const urlInterval = setInterval(createFloatingUrl, 800);
    
    // Create sparkles continuously
    const sparkleInterval = setInterval(createSparkle, 500);

    // Initial burst
    for (let i = 0; i < 5; i++) {
      setTimeout(createFloatingUrl, i * 200);
    }

    return () => {
      clearInterval(urlInterval);
      clearInterval(sparkleInterval);
    };
  }, []);

  return (
    <>
      {/* Floating URLs */}
      <div className="url-background">
        {floatingUrls.map((url) => (
          <div
            key={url.id}
            className={`floating-url ${url.isPhishing ? 'phishing' : 'safe'}`}
            style={{
              top: `${url.top}%`,
              animationDelay: `${url.animationDelay}s`,
              animationDuration: `${url.animationDuration}s`
            }}
          >
            {url.text}
          </div>
        ))}
      </div>

      {/* Sparkle Effects */}
      <div className="fixed inset-0 pointer-events-none z-5">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: `${sparkle.animationDelay}s`
            }}
          />
        ))}
      </div>
    </>
  );
}
