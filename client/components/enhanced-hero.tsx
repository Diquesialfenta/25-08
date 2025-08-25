import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Play, ArrowRight, Home, TrendingUp } from 'lucide-react';
import { FadeIn } from './animations';

const backgroundImages = [
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop',
];

export function EnhancedHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${image})` }}
            />
          </div>
        ))}
        
        {/* Simple overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Slideshow Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Badge */}
          <FadeIn delay={200}>
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <TrendingUp className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-gray-900">
                #1 Plataforma Inmobiliaria en España
              </span>
            </div>
          </FadeIn>

          {/* Main Heading */}
          <FadeIn delay={400}>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Encuentra tu
              <span className="block text-primary">
                hogar perfecto
              </span>
            </h1>
          </FadeIn>

          {/* Subtitle */}
          <FadeIn delay={600}>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Descubre propiedades únicas en las mejores ubicaciones.
              Más de <span className="text-primary font-semibold">10,000 familias</span> ya han encontrado su hogar ideal.
            </p>
          </FadeIn>

          {/* Search Bar */}
          <FadeIn delay={800}>
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 p-3 bg-white/95 backdrop-blur-sm rounded-2xl">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                  <Input
                    placeholder="Buscar por ciudad, barrio o código postal..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 border-0 bg-transparent focus-visible:ring-1 focus-visible:ring-primary text-gray-900"
                  />
                </div>
                <Button size="lg" className="h-12 px-8 bg-primary hover:bg-primary/90">
                  <Search className="h-5 w-5 mr-2" />
                  Buscar
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Action Buttons */}
          <FadeIn delay={1000}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-3 text-lg">
                Explorar propiedades
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>

              <Button variant="outline" size="lg" className="bg-white/90 hover:bg-white border-white/50 text-gray-900 px-8 py-3 text-lg">
                <Play className="h-5 w-5 mr-2" />
                Ver video
              </Button>
            </div>
          </FadeIn>

          {/* Trust Indicators */}
          <FadeIn delay={1200}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  15,000+
                </div>
                <div className="text-sm text-white/80 uppercase tracking-wide">
                  Propiedades
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  50+
                </div>
                <div className="text-sm text-white/80 uppercase tracking-wide">
                  Ciudades
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  98%
                </div>
                <div className="text-sm text-white/80 uppercase tracking-wide">
                  Satisfacción
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  24/7
                </div>
                <div className="text-sm text-white/80 uppercase tracking-wide">
                  Soporte
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <FadeIn delay={1400}>
        <div className="absolute bottom-8 right-8 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
