import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const ContactFooter = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16">
      {/* Section Contact */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        {/* Infos de contact */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Contactez-nous</h3>
          <p className="mb-4">
            <strong>Adresse:</strong>{" "}
            <a
              href="https://www.google.com/maps/place/The+Gates+Club/@36.2288437,6.5309386,17z/data=!3m1!4b1!4m6!3m5!1s0x12f16546be17a383:0x930daadb217e14d5!8m2!3d36.2288437!4d6.5309386!16s%2Fg%2F11kqhb49l_!5m2!1e1!1e4?entry=ttu&g_ep=EgoyMDI1MTAwMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Nouvelle Ville - Ali Mendjeli
            </a>
          </p>
          <p className="mb-4">
            <strong>Téléphone:</strong>{" "}
            <a href="tel:+213550274795" className="hover:underline">
              +213 550 27 47 95
            </a>
          </p>
          <p className="mb-4">
            <strong>Email:</strong>{" "}
            <a href="mailto:contact@club.com" className="hover:underline">
              join@gatesclub.com
            </a>
          </p>
          {/* Réseaux sociaux */}
          <div className="flex space-x-4 mt-6">
            <a href="https://www.facebook.com/thegatesclub?locale=fr_FR" className="hover:text-blue-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              <FaTwitter />
            </a>
            <a href="https://www.instagram.com/thegatesclub?fbclid=IwY2xjawNQSthleHRuA2FlbQIxMABicmlkETFXZmRQdkVJcWNkRG9OMFBmAR63QFLpMg_gMAFpnFWlGaqp1PpTnuGJnb9v6TQDODIB_G2wrqHd3kKzwJiO-g_aem_6i2G6hUm5ENhFL9Yi_Qicg" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-700 transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Google Maps */}
        <div className="h-64 md:h-full w-full rounded-lg overflow-hidden shadow-lg">
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3218.438371493711!2d6.530938600000001!3d36.2288437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f16546be17a383%3A0x930daadb217e14d5!2sThe%20Gates%20Club!5e0!3m2!1sfr!2sdz!4v1759730356567!5m2!1sfr!2sdz"
            className="w-full h-full border-0"
            allowFullScreen={true} // ← ici c'est boolean
            loading="lazy"
          />
        </div>
      </div>

      {/* Footer bas */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400">
        © {new Date().getFullYear()} Club. Tous droits réservés.
      </div>
    </footer>
  );
};

export default ContactFooter;
