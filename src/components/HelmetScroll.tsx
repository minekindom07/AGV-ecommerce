"use client";

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useScroll, useTransform, motion, useSpring, useMotionValue } from 'framer-motion';
import Link from 'next/link';

const FRAME_COUNTS = {
  main: 240,
  logo: 240,
  bottom: 240,
};

const TOTAL_FRAMES = FRAME_COUNTS.main + FRAME_COUNTS.logo + FRAME_COUNTS.bottom;

const SECTIONS = [
  { start: 0, end: 0.4, key: 'main', count: FRAME_COUNTS.main },
  { start: 0.4, end: 0.7, key: 'logo', count: FRAME_COUNTS.logo },
  { start: 0.7, end: 1.0, key: 'bottom', count: FRAME_COUNTS.bottom }
];

const BEATS = [
  { id: 'A', progress: [0, 0.2], title: "PURE PERFORMANCE", subtitle: "Engineered for the track" },
  { id: 'B', progress: [0.2, 0.4], title: "PRECISION DESIGN", subtitle: "Every curve serves speed" },
  { id: 'C', progress: [0.4, 0.6], title: "ICONIC IDENTITY", subtitle: "The mark of champions" },
  { id: 'D', progress: [0.6, 0.8], title: "AERODYNAMIC POWER", subtitle: "Built for extreme velocity" },
  { id: 'E', progress: [0.8, 1.0], title: "OWN THE RIDE", subtitle: "AGV Pista" }
];

const pad = (num: number, size: number) => {
  let s = num + "";
  while (s.length < size) s = "0" + s;
  return s;
};

export default function HelmetScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<Record<string, HTMLImageElement[]>>({
    main: [],
    logo: [],
    bottom: []
  });
  const [loadedCount, setLoadedCount] = useState(0);
  const [isPreloading, setIsPreloading] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preloading
  useEffect(() => {
    let loaded = 0;
    const total = 720; // 240 * 3
    const tempImages: Record<string, HTMLImageElement[]> = {
      main: [],
      logo: [],
      bottom: []
    };

    const loadImages = async () => {
      const folders = ['main', 'logo', 'bottom'] as const;
      
      for (const folder of folders) {
        for (let i = 1; i <= 240; i++) {
          const img = new Image();
          // Based on your folder list, they are named ezgif-frame-001.jpg etc.
          img.src = `/${folder}/ezgif-frame-${pad(i, 3)}.jpg`;
          
          img.onload = () => {
             loaded++;
             setLoadedCount(loaded);
             if (loaded === total) {
               setImages(tempImages);
               setIsPreloading(false);
             }
          };
          tempImages[folder].push(img);
        }
      }
    };

    loadImages();
  }, []);

  // Frame Logic
  useEffect(() => {
    if (isPreloading) return;

    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!ctx || !canvas) return;

      const progress = smoothProgress.get();
      let currentImg: HTMLImageElement | null = null;

      if (progress < 0.4) {
        const local = progress / 0.4;
        const idx = Math.floor(local * (FRAME_COUNTS.main - 1));
        currentImg = images.main[idx];
      } else if (progress < 0.7) {
        const local = (progress - 0.4) / 0.3;
        const idx = Math.floor(local * (FRAME_COUNTS.logo - 1));
        currentImg = images.logo[idx];
      } else {
        const local = Math.min((progress - 0.7) / 0.3, 0.999);
        const idx = Math.floor(local * (FRAME_COUNTS.bottom - 1));
        currentImg = images.bottom[idx];
      }

      if (currentImg && currentImg.complete) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw Image - 100% Width
        const scale = canvas.width / currentImg.width;
        const x = (canvas.width / 2) - (currentImg.width / 2) * scale;
        const y = (canvas.height / 2) - (currentImg.height / 2) * scale;
        
        ctx.drawImage(currentImg, x, y, currentImg.width * scale, currentImg.height * scale);
      }
    };

    const unsubscribe = smoothProgress.on("change", () => {
      render();
    });

    // Initial render
    render();

    return () => unsubscribe();
  }, [isPreloading, images, smoothProgress]);

  // Responsive canvas resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      {/* Sticky Canvas Container with 3% top/bottom crop */}
      <div 
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
        style={{ clipPath: 'inset(3% 0)' }}
      >
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-contain pointer-events-none will-change-transform"
        />
        
        {/* Scroll To Explore */}
        {!isPreloading && (
          <motion.div
            initial={{ opacity: 1 }}
            style={{ opacity: scrollOpacity }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <div className="text-white/40 text-xs tracking-[0.2em] font-light">SCROLL TO EXPLORE</div>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        )}

        {/* Loading UI */}
        {isPreloading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505] z-50">
            <div className="w-16 h-16 border-2 border-white/10 border-t-white rounded-full animate-spin mb-8" />
            <div className="w-48 h-[2px] bg-white/10 relative">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-white" 
                style={{ width: `${(loadedCount / 720) * 100}%` }} 
              />
            </div>
            <div className="mt-4 text-white/40 text-[10px] tracking-widest font-medium uppercase">
              Initializing Engine {Math.round((loadedCount / 720) * 100)}%
            </div>
          </div>
        )}

        {/* Beat Overlay Text - Always render to keep hooks stable */}
        {BEATS.map((beat) => (
          <BeatText key={beat.id} beat={beat} progress={smoothProgress} hide={isPreloading} />
        ))}
      </div>
    </div>
  );
}

function BeatText({ beat, progress, hide }: { beat: any, progress: any, hide?: boolean }) {
  const [start, end] = beat.progress;
  // Fade in at start, fade out at end
  const transformOpacity = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0, 1, 1, 0]);
  const y = useTransform(progress, [start, end], [20, -20]);

  // Combine transforms with hide state
  const opacity = hide ? 0 : transformOpacity;

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none"
    >
      <div className="max-w-4xl w-full text-center space-y-4">
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white/90 scrolly-text uppercase">
          {beat.title}
        </h2>
        <p className="text-sm md:text-lg tracking-[0.3em] font-light text-white/60 uppercase">
          {beat.subtitle}
        </p>
        
        {beat.id === 'E' && (
           <Link href="/shop" className="mt-12 group pointer-events-auto">
             <motion.button
               className="px-10 py-4 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-white/90 transition-colors"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
               Explore Now
             </motion.button>
           </Link>
        )}
      </div>
    </motion.div>
  );
}
