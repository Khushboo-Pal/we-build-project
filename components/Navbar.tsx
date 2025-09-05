// components/Navbar.tsx
import { navbarData } from '../data/navbarData';

interface NavbarProps {
  sections: string[];
}

export default function Navbar({ sections }: NavbarProps) {
  if (!sections || sections.length === 0) {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-10 bg-gray-900 bg-opacity-70 backdrop-blur-md p-4 transition-all duration-300 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-white tracking-widest">
          Portfolio
        </div>
        <div className="flex space-x-4">
          {navbarData.map((item) => {
            if (sections.includes(item.id)) {
              return (
                <a
                  key={item.id}
                  href={'#'+item.id}
                  className="text-white text-lg font-medium hover:text-cyan-400 transition-colors duration-300"
                >
                  {item.name}
                </a>
              );
            }
            return null;
          })}
        </div>
      </div>
    </nav>
  );
}
