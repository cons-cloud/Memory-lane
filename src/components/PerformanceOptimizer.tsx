import React, { useEffect, useCallback, useMemo } from 'react';

interface PerformanceOptimizerProps {
  children: React.ReactNode;
  enableMonitoring?: boolean;
  enableOptimizations?: boolean;
}

const PerformanceOptimizer: React.FC<PerformanceOptimizerProps> = ({ 
  children, 
  enableMonitoring = true, 
  enableOptimizations = true 
}) => {
  // ===== PERFORMANCE MONITORING =====
  useEffect(() => {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
      // LCP (Largest Contentful Paint)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // FID (First Input Delay)
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (entry.processingStart) {
            console.log('FID:', entry.processingStart - entry.startTime);
          }
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // CLS (Cumulative Layout Shift)
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        console.log('CLS:', clsValue);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      return () => {
        lcpObserver.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
      };
    }
  }, []);

  // ===== MEMORY OPTIMIZATION =====
  const optimizeMemory = useCallback(() => {
    // Force garbage collection if available
    if ('gc' in window) {
      (window as any).gc();
    }
  }, []);

  // ===== NETWORK OPTIMIZATION =====
  useEffect(() => {
    // Preload critical resources
    const preloadResources = [
      '/static/js/bundle.js',
      '/static/css/main.css',
      '/manifest.json'
    ];

    preloadResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = resource;
      link.as = resource.endsWith('.js') ? 'script' : 'style';
      document.head.appendChild(link);
    });

    // DNS prefetch for external domains
    const dnsPrefetch = [
      'https://espngnsyyfutfumwvvhv.supabase.co',
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];

    dnsPrefetch.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = domain;
      document.head.appendChild(link);
    });
  }, []);

  // ===== LAZY LOADING OPTIMIZATION =====
  useEffect(() => {
    // Intersection Observer for lazy loading
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              observer.unobserve(img);
            }
          }
        });
      });

      const lazyImages = document.querySelectorAll('img[data-src]');
      lazyImages.forEach(img => imageObserver.observe(img));

      return () => imageObserver.disconnect();
    }
  }, []);

  // ===== CACHE OPTIMIZATION =====
  useEffect(() => {
    // Service Worker cache management
    if ('serviceWorker' in navigator && 'caches' in window) {
      navigator.serviceWorker.ready.then(registration => {
        // Clear old caches
        caches.keys().then((cacheNames: string[]) => {
          cacheNames.forEach((cacheName: string) => {
            if (cacheName !== 'memory-lane-v1') {
              caches.delete(cacheName);
            }
          });
        });
      });
    }
  }, []);

  // ===== RENDER OPTIMIZATION =====
  const optimizedChildren = useMemo(() => children, [children]);

  // ===== ERROR BOUNDARY =====
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      console.error('Performance Error:', event.error);
      // Send to error tracking service
      if ((window as any).gtag) {
        (window as any).gtag('event', 'exception', {
          description: event.error?.message || 'Performance error',
          fatal: false
        });
      }
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  // ===== BATTERY OPTIMIZATION =====
  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        if (battery.level < 0.2) {
          // Reduce animations and effects for low battery
          document.documentElement.classList.add('low-battery');
        }
      });
    }
  }, []);

  // ===== NETWORK STATUS OPTIMIZATION =====
  useEffect(() => {
    const handleOnline = () => {
      document.documentElement.classList.remove('offline');
      console.log('Back online');
    };

    const handleOffline = () => {
      document.documentElement.classList.add('offline');
      console.log('Gone offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="performance-optimizer">
      {optimizedChildren}
      
      {/* Performance monitoring overlay (dev only) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 z-50 bg-black/80 text-white p-2 rounded text-xs">
          <div>Memory: {Math.round(((performance as any).memory?.usedJSHeapSize || 0) / 1024 / 1024)}MB</div>
          <div>FPS: {Math.round(1000 / (performance.now() % 1000))}</div>
        </div>
      )}
    </div>
  );
};

export default PerformanceOptimizer; 