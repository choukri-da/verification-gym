"use client";

import SlotSelector from '../SlotSelector';

export default function EvenementsBookingPage() {
  return (
    <SlotSelector 
      serviceName="Soirée Événementielle" 
      confirmPath="/booking/evenements/confirm"
      colorClass="bg-purple-600" // Couleur pour les créneaux
    />
  );
}