import Image from "next/image";
import Link from "next/link";

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-4xl font-bold text-[#68071A] mb-12">
          Nos Services
        </h2>

        {/* Grid services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Équipements */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/equipements.jpg"
      alt="Équipements modernes"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Équipements modernes</h3>
      <p className="text-sm opacity-90">
        Accès illimité aux meilleures machines de musculation, cardio et
        cross-training.
      </p>
    </div>
  </div>

  {/* Coaching */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/coach.jpg"
      alt="Coaching personnalisé"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Coaching personnalisé</h3>
      <p className="text-sm opacity-90">
        Des coachs certifiés pour un suivi individuel et des programmes adaptés
        à vos objectifs.
      </p>
    </div>
  </div>

  {/* Piscine */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/PICINE.jpg"
      alt="Piscine & Aquafitness"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Piscine & Aquafitness</h3>
      <p className="text-sm opacity-90">
        Piscine intérieure chauffée avec cours collectifs d’aquafitness,
        aquabike et natation.
      </p>
    </div>
  </div>

  {/* Spa */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/massage.png"
      alt="Spa & détente"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Spa & Bien-être</h3>
      <p className="text-sm opacity-90">
        Sauna, hammam et massages pour une récupération optimale après vos
        séances.
      </p>
    </div>
  </div>

  {/* Terrains */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/tennis.jpg"
      alt="Terrains sportifs"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Terrains multisports</h3>
      <p className="text-sm opacity-90">
        Terrains de tennis, basket et football disponibles pour vos matchs entre
        amis.
      </p>
    </div>
  </div>

  {/* Restaurant */}
  <div className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition h-80">
    <Image
      src="/pictures/Sports/restaurant.jpg"
      alt="Restaurant & Nutrition"
      fill
      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 group-hover:bg-black/60 transition"></div>
    <div className="absolute bottom-0 p-6 text-white">
      <h3 className="text-2xl font-semibold">Restaurant & Nutrition</h3>
      <p className="text-sm opacity-90">
        Un espace convivial pour déguster des repas sains, des smoothies et des
        plats énergétiques adaptés aux sportifs.
      </p>
    </div>
  </div>
</div>


        {/* CTA */}
        <div className="mt-20">
          <Link
            href="#contact"
            className="px-8 py-4 bg-[#68071A] text-white font-semibold rounded-lg shadow hover:scale-105 transition-transform"
          >
            Réserver
          </Link>
        </div>
      </div>
    </section>
  );
}
