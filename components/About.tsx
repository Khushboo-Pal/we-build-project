// components/About.tsx
import { aboutData } from '../data/aboutData';

export default function About() {
  if (!aboutData || !aboutData.title) {
    return null;
  }

  return (
    <section id="about" className="py-20 md:py-32 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center space-y-12 md:space-y-0 md:space-x-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">
              {aboutData.title}
            </h2>
            <p className="text-lg md:text-xl font-light text-gray-300 mb-6 leading-relaxed">
              {aboutData.description}
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src={aboutData.image}
              alt="About Us"
              className="rounded-xl shadow-2xl transition-all duration-500 transform hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
