// components/Hero.tsx
import { heroData } from '../data/heroData';

export default function Hero() {
  if (!heroData || !heroData.title) {
    return null;
  }

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center bg-gray-950 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-gray-950 opacity-50 animate-pulse-slow"></div>
        <div className="absolute inset-0 bg-dots-grid opacity-20"></div>
      </div>
      <div className="z-10 text-center p-8">
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-extrabold mb-4 animate-fade-in-up transition-all duration-1000">
          {heroData.title}
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl font-light text-gray-400 mb-8 animate-fade-in-up transition-all duration-1000 delay-300">
          {heroData.subtitle}
        </p>
        <div className="flex justify-center space-x-4 animate-fade-in-up transition-all duration-1000 delay-500">
          <a
            href="#about"
            className="px-6 py-3 rounded-full text-lg font-semibold bg-cyan-600 text-white shadow-lg transform hover:scale-105 hover:bg-cyan-700 transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
