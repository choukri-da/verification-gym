// components/AboutSection.tsx
import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="relative bg-white pt-20 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Texte */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            About <span className="text-[#68071A]">The Gates Club</span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Bienvenue au <span className="font-semibold">Gates Club</span>, 
            un espace moderne et complet dédié au sport, au bien-être et à la détente. 
            Nous vous proposons une salle de sport entièrement équipée, une piscine 
            intérieure de qualité, ainsi qu’un complexe multisport avec tennis, fitness, 
            et bien plus encore.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Que vous soyez débutant ou athlète confirmé, notre objectif est de vous offrir 
            un environnement inspirant pour atteindre vos meilleures performances.
          </p>
          <button className="px-6 py-3 bg-[#68071A] text-white font-semibold rounded-lg shadow-md hover:bg-white hover:text-[#68071A] border border-[#68071A] transition">
            Découvrir nos services
          </button>
        </div>

        {/* Images */}
        <div className="relative grid grid-cols-2 gap-4">
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/pictures/Sports/about.jpg" // 📌 Image de la salle
              alt="Salle de sport moderne"
              fill
              className="object-cover hover:scale-105 transition"
            />
          </div>
          <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg mt-8">
            <Image
              src="/pictures/Sports/PICINE.jpg" // 📌 Image de la piscine
              alt="Piscine intérieure"
              fill
              className="object-cover hover:scale-105 transition"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
