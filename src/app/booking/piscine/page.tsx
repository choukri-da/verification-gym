"use client";

import SlotSelector from '../SlotSelector';

export default function PiscineBookingPage() {
  return (
    <SlotSelector 
      serviceName="Accès Piscine" 
      confirmPath="/booking/piscine/confirm"
      colorClass="bg-cyan-600" // Couleur pour les créneaux
    />
  );
}