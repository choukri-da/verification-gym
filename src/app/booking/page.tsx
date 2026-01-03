// app/booking/page.tsx
"use client";
import Header from "@/components/ui/Header";
import {
  Calendar,
  Users,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Trophy,
  ChevronDown,
  ArrowRight,
  Mail,
} from "lucide-react";
import Link from "next/link";

// Données statiques
const services = [
  {
    id: "tennis",
    name: "Tennis",
    description: "Réservez un court de qualité pro.",
    price: "Dès 2000 DZD/h",
    href: "/booking/tennis",
    image: "/pictures/Sports/tennis.jpg",
    bgLight: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  {
    id: "piscine",
    name: "Piscine",
    description: "Détente, accès journée/demi-journée.",
    price: "Dès 1500 DZD",
    href: "/booking/piscine",
    image: "/pictures/Sports/PICINE.jpg",
    bgLight: "bg-cyan-50",
    textColor: "text-cyan-700",
  },
  {
    id: "restaurant",
    name: "Restaurant",
    description: "Gastronomie, réservez votre table.",
    price: "Réservation gratuite",
    href: "/booking/restaurant",
    image: "/pictures/Sports/restaurant.jpg",
    bgLight: "bg-orange-50",
    textColor: "text-orange-700",
  },
  {
    id: "evenements",
    name: "Événements",
    description: "Soirées et moments inoubliables.",
    price: "Sur devis",
    icon: "🎉",
    href: "/booking/evenements",
    gradient: "from-purple-500 to-pink-600",
    bgLight: "bg-purple-50",
    textColor: "text-purple-700",
  },
];

const features = [
  {
    icon: Clock,
    title: "Instantané",
    description: "Confirmation 24/7",
  },
  {
    icon: Calendar,
    title: "Flexible",
    description: "Annulation facile",
  },
  {
    icon: Users,
    title: "Liberté",
    description: "Pas d'abonnement",
  },
  {
    icon: MapPin,
    title: "Sur place",
    description: "Paiement à l'arrivée",
  },
];

export default function BookingHomePage() {
  const scrollToServices = () => {
    document
      .getElementById("services-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-[#68071A] selection:text-white">
      <div className="absolute top-0 left-0 w-full text-3xl font-bold text-white z-10">
          <Header />
        </div>
      {/* --- HERO SECTION --- */}
      <div
        className="relative h-screen flex items-center justify-center bg-cover bg-top md:bg-center "
        style={{
          backgroundImage:
            "url('/pictures/Landingpage/Page1/Landing_page.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-gray-50/60"></div>

        {/* CORRECTION ICI : Ajout de pb-32 pour créer de l'espace avant les cartes */}
        <div className="relative z-10 text-center px-4 w-full max-w-5xl mx-auto pt-20 pb-32 md:pb-40">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6 md:mb-8 shadow-lg">
            <Sparkles className="text-yellow-400 fill-yellow-400" size={14} />
            <span className="text-white text-xs md:text-sm font-medium tracking-wide uppercase">
              L'excellence accessible
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-4 md:mb-6 drop-shadow-xl">
            Bienvenue au <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-orange-200 to-yellow-200">
              The Gates Club
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-2xl text-gray-100 max-w-xl md:max-w-2xl mx-auto mb-8 md:mb-10 font-light leading-relaxed px-2">
            Votre destination sport et loisirs à Constantine.
            <span className="block mt-2 font-medium text-white">
              Réservez sans abonnement.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-stretch sm:items-center px-4 sm:px-0">
            <button
              onClick={scrollToServices}
              className="px-8 py-3.5 bg-[#68071A] hover:bg-[#800920] text-white rounded-xl md:rounded-full font-semibold transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Réserver maintenant <ArrowRight size={18} />
            </button>
            <a
              href="tel:+213550123456"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl md:rounded-full font-semibold transition-all flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              Nous appeler
            </a>
          </div>
        </div>
      </div>

      {/* --- SERVICES GRID --- */}
      {/* CORRECTION ICI : Ajustement de la marge négative pour ne pas trop chevaucher */}
      <div
        id="services-section"
        className="relative z-20 -mt-24 px-4 sm:px-6 lg:px-8 pb-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* ... le reste de votre boucle map services reste identique ... */}
            {services.map((service) => (
              // ... votre code de carte ...
              <Link
                key={service.id}
                href={service.href}
                className="group h-full block active:scale-[0.98] transition-transform"
              >
                <div className="bg-white h-full rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-row sm:flex-col items-center sm:items-stretch">
                  {/* ... contenu de la carte ... */}
                  <div
                    className="w-24 sm:w-auto h-24 sm:h-32 flex items-center justify-center flex-shrink-0 sm:relative bg-cover bg-center"
                    style={{ backgroundImage: `url(${service.image})` }}
                  >
                    <span className="text-3xl sm:text-5xl transform sm:group-hover:scale-110 transition-transform duration-300 drop-shadow-md">
                      {service.icon}
                    </span>
                  </div>
                  {/* ... Reste du texte de la carte ... */}
                  <div className="p-4 sm:p-6 flex flex-col flex-grow text-left">
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-900 sm:mb-2">
                      {service.name}
                    </h3>
                    <p className="text-gray-500 text-xs sm:text-sm mb-2">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {/* --- FEATURES SECTION --- */}
          <div className="mt-16 md:mt-24 mb-12 md:mb-16">
            <div className="text-center mb-10 md:mb-16">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
                L'expérience Gates Club
              </h2>
              <div className="h-1 w-16 md:w-20 bg-[#68071A] mx-auto rounded-full"></div>
            </div>

            {/* Grid 2x2 sur mobile est mieux que 1x1 pour les icones */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center px-2"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 mb-4 rounded-xl md:rounded-2xl bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#68071A]">
                    <feature.icon size={24} className="md:w-7 md:h-7" />
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-xs md:text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* --- CTA & INFO --- */}
          <div className="bg-[#1a1a1a] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl relative mx-auto">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(#ffffff 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            ></div>

            <div className="relative z-10 p-6 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10">
              <div className="text-center md:text-left md:w-1/2">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-3 text-[#68071A]">
                  <Trophy size={20} className="text-yellow-500" />
                  <span className="text-yellow-500 font-bold tracking-wider text-xs uppercase">
                    Club Premium
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
                  Prêt à réserver ?
                </h2>
                <p className="text-gray-400 text-sm md:text-lg mb-6 md:mb-8">
                  Rejoignez-nous pour une session de sport ou un moment de
                  détente. Simple et rapide.
                </p>

                <div className="grid grid-cols-1 gap-3 text-white/80 text-sm bg-white/5 p-4 rounded-xl border border-white/10 md:bg-transparent md:p-0 md:border-0 md:grid-cols-3">
                  <div className="flex items-center gap-3 md:gap-2">
                    <Clock size={16} className="text-[#68071A]" /> 7j/7 : 07h -
                    23h
                  </div>
                  <div className="flex items-center gap-3 md:gap-2">
                    <MapPin size={16} className="text-[#68071A]" /> Constantine
                    Centre
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto min-w-[250px]">
                <a
                  href="tel:+213550123456"
                  className="bg-white text-[#1a1a1a] hover:bg-gray-100 py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-3 transition-colors shadow-lg active:scale-95"
                >
                  <Phone size={18} />
                  0550 12 34 56
                </a>
                <button className="border border-white/20 text-white hover:bg-white/10 py-3.5 px-6 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors active:scale-95">
                  <Mail size={18} />
                  Contactez-nous
                </button>
              </div>
            </div>
          </div>

          {/* Footer Copyright simple pour mobile */}
          <div className="mt-8 text-center text-gray-400 text-xs">
            © 2024 The Gates Club. Tous droits réservés.
          </div>
        </div>
      </div>
    </div>
  );
}
