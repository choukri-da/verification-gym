"use client";
import Link from "next/link";
import Header from "@/components/ui/Header";
import AboutSection from "@/components/ui/AboutSection";
import ServicesSection from "@/components/ui/ServicesSection";
import Pricing from "@/components/Pricing";
import ContactFooter from "@/components/ContactFooter";

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <div
        id="home"
        className="h-screen flex bg-cover bg-center relative"
        style={{ backgroundImage: "url('/pictures/Sports/Landing_page.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Header */}
        <div className="absolute top-0 left-0 w-full text-3xl font-bold text-white z-10">
          <Header />
        </div>

        {/* Main Content */}
        <div className="w-full h-full flex flex-col items-center justify-center font-sans text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white m-6 relative z-10 leading-tight">
            BE YOUR BEST
            <br />
            WITH THE GATES CLUB
          </h1>

          <Link href="/signin">
            <button className="px-6 py-3 sm:px-8 sm:py-4 bg-[#68071A] text-white font-semibold rounded-lg shadow-lg hover:bg-white hover:text-black transition relative z-10 text-sm sm:text-base md:text-lg">
              JOIN US
            </button>
          </Link>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-20 px-4 sm:px-8">
        <AboutSection />
      </section>

      {/* Services Section */}
      <section id="offer" className="py-12 sm:py-20 px-4 sm:px-8">
        <ServicesSection />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-12 px-4 sm:px-8">
        <Pricing />
      </section>

      {/* Footer */}
      <section id="contact" className=" ">
        <ContactFooter />
      </section>
    </>
  );
}
