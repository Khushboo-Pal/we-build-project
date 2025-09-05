// components/Services.tsx
import { servicesData } from '../data/servicesData';

export default function Services() {
  if (!servicesData || !servicesData.title) {
    return null;
  }

  return (
    <section id="services" className="py-20 md:py-32 bg-gray-950 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-cyan-400">
          {servicesData.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800 p-8 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 border border-gray-700"
            >
              <h3 className="text-2xl font-semibold mb-4 text-cyan-200">
                {service.name}
              </h3>
              <p className="text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
