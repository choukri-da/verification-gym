// src/app/booking/tennis/page.tsx
"use client";

// Utilisation du chemin relatif corrigé :
import SlotSelector from '../SlotSelector';

export default function TennisBookingPage() {
  return (
    <SlotSelector 
      serviceName="Court de Tennis" 
      confirmPath="/booking/tennis/confirm"
      colorClass="bg-green-600" // Couleur verte classique pour le tennis
    />
  );
}