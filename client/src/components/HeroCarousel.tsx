import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Video } from "lucide-react";

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Next Match: Scotland FC vs Rangers",
      subtitle: "Saturday, 3:00 PM GMT",
      buttonText: "Watch Preview",
      buttonIcon: Play,
      bgColor: "from-scotland-blue to-scotland-dark",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800",
    },
    {
      id: 2,
      title: "Victory Highlights Available",
      subtitle: "Scotland FC 3-1 Celtic - Match Replay",
      buttonText: "Watch Highlights",
      buttonIcon: Play,
      bgColor: "from-green-700 to-green-900",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800",
    },
    {
      id: 3,
      title: "Exclusive Player Interview",
      subtitle: "Captain speaks ahead of crucial fixture",
      buttonText: "Watch Now",
      buttonIcon: Video,
      bgColor: "from-scotland-orange to-red-600",
      image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative">
      <div className="carousel-container">
        {slides.map((slide, index) => {
          const Icon = slide.buttonIcon;
          return (
            <div
              key={slide.id}
              className={`carousel-item ${
                index === currentSlide ? "active" : ""
              } relative h-64 md:h-80 bg-gradient-to-r ${slide.bgColor} overflow-hidden`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover opacity-30"
              />
              
              <div className="absolute inset-0 flex items-center justify-center text-center text-white p-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">{slide.title}</h2>
                  <p className="text-lg mb-6">{slide.subtitle}</p>
                  <Button className="bg-scotland-orange hover:bg-orange-600 px-8 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 h-auto">
                    <Icon className="w-5 h-5 mr-2" />
                    {slide.buttonText}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-opacity ${
              index === currentSlide
                ? "bg-white opacity-75"
                : "bg-white opacity-50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
