import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
  cta: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    title: "Summer Electronics Sale",
    subtitle: "UP TO 40% OFF",
    description: "Upgrade your tech with our premium OLED TVs and noise-canceling headphones.",
    image: "https://picsum.photos/seed/promo1/1200/600",
    color: "bg-indigo-900",
    cta: "Shop Electronics"
  },
  {
    id: 2,
    title: "Fashion Forward 2026",
    subtitle: "NEW ARRIVALS",
    description: "Discover the latest trends in urban explorer gear and premium cotton essentials.",
    image: "https://picsum.photos/seed/promo2/1200/600",
    color: "bg-emerald-900",
    cta: "Explore Style"
  },
  {
    id: 3,
    title: "Home Transformation",
    subtitle: "EXCLUSIVE DEALS",
    description: "Create your sanctuary with luxury bedding and smart home automation hubs.",
    image: "https://picsum.photos/seed/promo3/1200/600",
    color: "bg-amber-900",
    cta: "View Home"
  }
];

export const PromoSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative h-[450px] sm:h-[600px] w-full overflow-hidden rounded-3xl sm:rounded-[2.5rem] group shadow-2xl shadow-indigo-900/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className={`absolute inset-0 ${SLIDES[current].color}`}
        >
          <img
            src={SLIDES[current].image}
            alt={SLIDES[current].title}
            className="w-full h-full object-cover opacity-60 mix-blend-overlay scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col justify-center px-10 sm:px-20 max-w-3xl">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-4 sm:space-y-6"
            >
              <span className="inline-block text-indigo-400 font-black tracking-[0.2em] text-[10px] sm:text-xs uppercase bg-indigo-500/10 backdrop-blur-md px-3 py-1 rounded-full">
                {SLIDES[current].subtitle}
              </span>
              <h2 className="text-4xl sm:text-7xl font-black text-white leading-[1.05] tracking-tight">
                {SLIDES[current].title}
              </h2>
              <p className="text-gray-300 text-sm sm:text-xl max-w-lg leading-relaxed font-medium">
                {SLIDES[current].description}
              </p>
              <div className="pt-4 sm:pt-6">
                <button className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-500 flex items-center space-x-3 w-fit shadow-xl shadow-black/20 active:scale-95 group/btn">
                  <span>{SLIDES[current].cta}</span>
                  <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 transition-all rounded-full ${
              current === idx ? "w-8 bg-white" : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-black/40 hidden sm:block"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-black/40 hidden sm:block"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
};
