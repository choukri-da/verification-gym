import React from "react";

const Pricing = () => {
  const plans = [
    {
      name: "Mensuel",
      price: "10€ / mois",
      features: ["Accès complet", "Support 24/7"],
      popular: false,
    },
    {
      name: "Trimestriel",
      price: "27€ / 3 mois",
      features: ["Accès complet", "Support 24/7", "10% de réduction"],
      popular: true, // Offre la plus populaire
    },
    {
      name: "Annuel",
      price: "100€ / an",
      features: ["Accès complet", "Support 24/7", "15% de réduction"],
      popular: false,
    },
  ];

  return (
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Nos abonnements</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl shadow-md flex flex-col items-center transition transform hover:scale-105 ${
                plan.popular
                  ? "bg-[#68071A] text-white border-2 border-[#68071A]"
                  : "bg-white"
              }`}
            >
              {plan.popular && (
                <span className="bg-yellow-400 text-black px-3 py-1 rounded-full mb-4 font-semibold">
                  Populaire
                </span>
              )}
              <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
              <p className="text-2xl font-bold mb-6">{plan.price}</p>
              <ul className="mb-6 space-y-2 text-center">
                {plan.features.map((feature, i) => (
                  <li key={i}>• {feature}</li>
                ))}
              </ul>
              <button
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  plan.popular
                    ? "bg-white text-[#68071A] hover:bg-gray-100"
                    : "bg-[#68071A] text-white hover:[#540515]"
                }`}
              >
                Choisir
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
