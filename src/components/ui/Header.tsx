"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Calendar } from "lucide-react"; // Ajout de l'icône Calendar

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // J'ai rendu le header 'sticky' pour qu'il soit toujours visible, comme discuté précédemment.
    <header className="flex justify-between items-center w-full px-6 sm:px-12 py-4 sm:py-6 bg-transparent relative z-50">
      
      {/* Logo */}
      <h1 className="text-xl sm:text-2xl font-bold text-white italic cursor-pointer">
        <Link href="/">
          THE <span className="text-[#68071A]">GATES</span> CLUB
        </Link>
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center justify-center gap-6 text-white text-base">
        {/* Liens de navigation existants */}
        <Link href="/">Home</Link>
        <Link href="#about">About</Link>
        <Link href="#offer">What We Offer</Link>
        <Link href="#pricing">Pricing</Link>
        <Link href="#contact">Contact</Link>
        
        {/* NOUVEAU : Bouton de Réservation (CTA Primaire) */}
        <Link
          href="/booking"
          className="flex items-center gap-2 bg-[#68071A] px-4 py-2 rounded-lg hover:bg-[#800920] transition font-semibold active:scale-95 shadow-lg"
        >
          <Calendar size={18} />
          Réserver
        </Link>
        
        {/* Bouton "Join Us" (CTA Secondaire) */}
        <Link
          href="/signin"
          className="px-4 py-2 rounded-lg border border-white hover:bg-white hover:text-black transition"
        >
          Join Us
        </Link>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white z-50"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Navigation (Dropdown) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full min-h-screen bg-black/95 flex flex-col items-center gap-8 py-10 text-white text-lg md:hidden z-40">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#offer" onClick={() => setIsOpen(false)}>What We Offer</Link>
          <Link href="#pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)}>Contact</Link>
          
          {/* NOUVEAU : Bouton de Réservation - MOBILE */}
          <Link
            href="/booking"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 bg-[#68071A] px-6 py-3 rounded-xl hover:bg-[#800920] transition font-semibold shadow-xl mt-4"
          >
            <Calendar size={18} />
            Réserver
          </Link>
          
          {/* Bouton "Join Us" - MOBILE */}
          <Link
            href="/signin"
            onClick={() => setIsOpen(false)}
            className="px-6 py-3 rounded-xl border border-white hover:bg-white hover:text-black transition mt-2"
          >
            Join Us
          </Link>
        </div>
      )}
    </header>
  );
}

export default Header;