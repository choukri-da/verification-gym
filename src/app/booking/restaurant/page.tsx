"use client";

import SlotSelector from '../SlotSelector';

export default function RestaurantBookingPage() {
  return (
    <SlotSelector 
      serviceName="Table au Restaurant" 
      confirmPath="/booking/restaurant/confirm"
      colorClass="bg-orange-600" // Couleur pour les créneaux
    />
  );
}