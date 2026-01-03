
"use client";
import Image from "next/image";

export default function GallerySection() {
  const images = [
    "/pictures/gallery/gym1.jpg",
    "/pictures/gallery/gym2.jpg",
    "/pictures/gallery/pool.jpg",
    "/pictures/gallery/spa.jpg",
    "/pictures/gallery/restaurant.jpg",
    "/pictures/gallery/team.jpg",
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-[#68071A] mb-12 italic">
          Découvrez nos espaces
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-xl shadow-md hover:scale-105 transition">
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={400}
                height={300}
                className="object-cover w-full h-64"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
