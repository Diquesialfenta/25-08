import React, { useState, useMemo } from "react";
import { PropertyFilters } from "@shared/api";
import { mockProperties } from "@shared/mockData";
import { Header } from "@/components/header";
import { PropertyCard } from "@/components/property-card";
import { PropertyFiltersComponent } from "@/components/property-filters";
import { EnhancedHero } from "@/components/enhanced-hero";
import { AnimatedStats } from "@/components/animated-stats";
import { TestimonialsSection } from "@/components/testimonials";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn, StaggeredFadeIn, ScaleIn } from "@/components/animations";
import {
  MapPin,
  TrendingUp,
  Users,
  Home,
  Shield,
  Zap,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Building,
  Target,
  Smartphone
} from "lucide-react";

export default function Index() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [showMap, setShowMap] = useState(false);

  // Filter properties based on current filters
  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      if (filters.city && property.location.city !== filters.city) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (filters.status && property.status !== filters.status) return false;
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      if (filters.minBedrooms && property.features.bedrooms < filters.minBedrooms) return false;
      if (filters.maxBedrooms && property.features.bedrooms > filters.maxBedrooms) return false;
      if (filters.minArea && property.features.area < filters.minArea) return false;
      if (filters.maxArea && property.features.area > filters.maxArea) return false;

      return true;
    });
  }, [filters]);

  const handleFiltersChange = (newFilters: PropertyFilters) => {
    setFilters(newFilters);
  };

  const stats = [
    { icon: Home, value: 15000, suffix: '+', label: 'Propiedades', color: 'text-primary' },
    { icon: Building, value: 50, suffix: '+', label: 'Ciudades', color: 'text-real-estate-gold' },
    { icon: Users, value: 98, suffix: '%', label: 'Satisfacción', color: 'text-real-estate-green' },
    { icon: Clock, value: 24, suffix: '/7', label: 'Soporte', color: 'text-real-estate-navy' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <EnhancedHero />

      {/* Statistics Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Números que hablan por sí solos
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Somos líderes en el mercado inmobiliario español con resultados comprobados
                </p>
              </div>
            </FadeIn>
            <AnimatedStats stats={stats} />
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Encuentra tu propiedad ideal
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Utiliza nuestros filtros inteligentes para encontrar exactamente lo que buscas
                </p>
              </div>
            </FadeIn>

            <ScaleIn delay={400}>
              <PropertyFiltersComponent
                filters={filters}
                onFiltersChange={handleFiltersChange}
              />
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/20">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <FadeIn>
              <div className="flex flex-col md:flex-row justify-between items-center mb-16">
                <div>
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Propiedades destacadas
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Descubre las mejores oportunidades del mercado
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 md:mt-0">
                  <Button
                    variant={showMap ? "outline" : "default"}
                    onClick={() => setShowMap(false)}
                    className="transition-all duration-300"
                  >
                    Lista
                  </Button>
                  <Button
                    variant={showMap ? "default" : "outline"}
                    onClick={() => setShowMap(true)}
                    className="transition-all duration-300"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Mapa
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Map View Placeholder */}
            {showMap ? (
              <FadeIn>
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <CardContent className="p-20">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <MapPin className="h-10 w-10 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        Mapa interactivo próximamente
                      </h3>
                      <p className="text-muted-foreground text-lg max-w-md mx-auto">
                        Visualiza todas las propiedades en un mapa interactivo con filtros
                        avanzados y búsqueda por ubicación
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProperties.length > 0 ? (
                  filteredProperties.slice(0, 6).map((property, index) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      delay={index * 200}
                    />
                  ))
                ) : (
                  <FadeIn>
                    <div className="col-span-full text-center py-20">
                      <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8">
                        <TrendingUp className="h-10 w-10 text-muted-foreground" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        No se encontraron propiedades
                      </h3>
                      <p className="text-muted-foreground text-lg max-w-md mx-auto">
                        Intenta ajustar tus filtros de búsqueda para ver más resultados
                      </p>
                    </div>
                  </FadeIn>
                )}
              </div>
            )}

            {filteredProperties.length > 6 && !showMap && (
              <FadeIn delay={1000}>
                <div className="text-center mt-16">
                  <Button size="lg" className="group">
                    Ver todas las propiedades
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </FadeIn>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  ¿Por qué elegir InmoFind?
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Somos más que una plataforma inmobiliaria. Somos tu socio estratégico
                  en la búsqueda del hogar perfecto
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <StaggeredFadeIn staggerDelay={200}>
                {[
                  {
                    icon: Shield,
                    title: "Propiedades Verificadas",
                    description: "Todas nuestras propiedades pasan por un riguroso proceso de verificación legal y técnica",
                    color: "text-green-600"
                  },
                  {
                    icon: Zap,
                    title: "Búsqueda Inteligente",
                    description: "IA avanzada que aprende de tus preferencias para mostrarte solo lo que realmente te interesa",
                    color: "text-primary"
                  },
                  {
                    icon: Users,
                    title: "Agentes Expertos",
                    description: "Equipo de profesionales certificados con más de 10 años de experiencia en el mercado",
                    color: "text-orange-500"
                  },
                  {
                    icon: Target,
                    title: "Análisis de Mercado",
                    description: "Datos en tiempo real y análisis predictivos para tomar las mejores decisiones de inversión",
                    color: "text-blue-600"
                  },
                  {
                    icon: Smartphone,
                    title: "Experiencia Mobile",
                    description: "Aplicación móvil nativa con realidad aumentada para visitas virtuales inmersivas",
                    color: "text-purple-600"
                  },
                  {
                    icon: CheckCircle,
                    title: "Garantía de Satisfacción",
                    description: "98% de satisfacción del cliente con garantía de devolución en los primeros 30 días",
                    color: "text-green-600"
                  }
                ].map((feature, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                        <feature.icon className={`h-8 w-8 ${feature.color}`} />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </StaggeredFadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                ¿Listo para encontrar tu hogar perfecto?
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Únete a miles de familias que ya han encontrado su lugar ideal con InmoFind
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-3 text-lg">
                  Comenzar búsqueda
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                  Hablar con un experto
                  <Users className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                    <Home className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold">InmoFind</span>
                </div>
                <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                  Tu aliado de confianza en la búsqueda del hogar perfecto.
                  Tecnología avanzada, servicio humano excepcional.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-300">4.9/5 en reseñas de clientes</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Servicios</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>Compra de propiedades</li>
                  <li>Alquiler residencial</li>
                  <li>Inversión inmobiliaria</li>
                  <li>Tasaciones profesionales</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Contacto</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>+34 900 123 456</li>
                  <li>info@inmofind.es</li>
                  <li>Madrid, España</li>
                  <li>Lun-Vie: 9:00-20:00</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 InmoFind. Todos los derechos reservados.
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacidad</a>
                <a href="#" className="hover:text-white transition-colors">Términos</a>
                <a href="#" className="hover:text-white transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
