// src/components/UI/Modal.tsx
"use client";

import { X } from 'lucide-react';
import React, { useRef, useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  // Optionnel: Définir la largeur de la modale
  size?: 'sm' | 'md' | 'lg';
}

export default function Modal({ isOpen, onClose, title, children, size = 'sm' }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Gérer la fermeture au clic à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Gérer la fermeture à la touche Echap
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const widthClass = size === 'lg' ? 'max-w-xl' : size === 'md' ? 'max-w-lg' : 'max-w-md';

  return (
    // Arrière-plan (Overlay)
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300">
      
      {/* Contenu de la Modale */}
      <div 
        ref={modalRef} 
        className={`bg-white rounded-xl shadow-2xl w-full transform transition-all duration-300 scale-100 ${widthClass}`}
      >
        {/* En-tête de la Modale */}
        <div className="flex justify-between items-center p-5 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-900 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Fermer la modale"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Corps de la Modale */}
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
}