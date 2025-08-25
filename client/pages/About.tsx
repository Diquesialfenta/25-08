import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, StaggeredFadeIn, ScaleIn } from "@/components/animations";
import {
  Building,
  Users,
  Award,
  TrendingUp,
  Heart,
  Shield,
  Target,
  Star,
  MapPin,
  Calendar,
  CheckCircle,
  Globe,
  Phone,
  Mail,
  Linkedin,
  ArrowRight
} from "lucide-react";

const teamMembers = [
  {
    name: "María García",
    role: "CEO & Fundadora",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    description: "15 años de experiencia en el sector inmobiliario. Especialista en inversiones y desarrollo urbano.",
    linkedin: "#"
  },
  {
    name: "Carlos Ruiz",
    role: "Director de Ventas",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    description: "Experto en negociación y relaciones comerciales. Más de 1000 operaciones cerradas exitosamente.",
    linkedin: "#"
  },
  {
    name: "Ana Martínez",
    role: "Directora de Marketing",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    description: "Especialista en marketing digital y estrategias de comunicación. MBA en Marketing Internacional.",
    linkedin: "#"
  },
  {
    name: "Javier López",
    role: "Director Técnico",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    description: "Ingeniero con experiencia en desarrollo de plataformas tecnológicas y análisis de datos.",
    linkedin: "#"
  }
];

const achievements = [
  {
    icon: Award,
    title: "Mejor Inmobiliaria 2023",
    description: "Premio otorgado por la Asociación Española del Sector Inmobiliario",
    year: "2023"
  },
  {
    icon: Star,
    title: "Certificación ISO 9001",
    description: "Calidad en procesos y atención al cliente certificada internacionalmente",
    year: "2022"
  },
  {
    icon: Globe,
    title: "Expansión Internacional",
    description: "Presencia en 5 países europeos con oficinas locales",
    year: "2021"
  },
  {
    icon: TrendingUp,
    title: "Líder en Ventas Online",
    description: "Mayor volumen de ventas digitales en el mercado español",
    year: "2020"
  }
];

const stats = [
  { value: 15000, suffix: '+', label: 'Propiedades vendidas', icon: Building },
  { value: 50, suffix: '+', label: 'Ciudades', icon: MapPin },
  { value: 98, suffix: '%', label: 'Satisfacción cliente', icon: Heart },
  { value: 12, suffix: '', label: 'Años de experiencia', icon: Calendar },
];

const values = [
  {
    icon: Shield,
    title: "Transparencia",
    description: "Operamos con total transparencia, proporcionando información clara y veraz en cada transacción."
  },
  {
    icon: Heart,
    title: "Compromiso",
    description: "Nos comprometemos a superar las expectativas de nuestros clientes en cada proyecto."
  },
  {
    icon: Target,
    title: "Excelencia",
    description: "Buscamos la excelencia en cada proceso, desde la consultoría hasta el cierre de la operación."
  },
  {
    icon: Users,
    title: "Cercanía",
    description: "Mantenemos un trato cercano y personalizado, adaptándonos a las necesidades específicas."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-primary/5 via-background to-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <FadeIn>
                <Badge className="mb-6" variant="outline">
                  <Building className="h-4 w-4 mr-2" />
                  Fundada en 2012
                </Badge>
                <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                  Somos InmoFind
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
                  Más que una inmobiliaria, somos tu socio estratégico en la búsqueda del hogar perfecto. 
                  Con más de una década de experiencia, hemos ayudado a miles de familias a encontrar 
                  su lugar ideal en España.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="px-8 py-3 text-lg">
                    Conoce nuestro equipo
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                    Ver propiedades
                  </Button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/20">
          <div className="container mx-auto px-6">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Números que nos respaldan
                </h2>
                <p className="text-xl text-muted-foreground">
                  Más de una década construyendo confianza y resultados excepcionales
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <StaggeredFadeIn staggerDelay={200}>
                {stats.map((stat, index) => (
                  <Card key={index} className="text-center border-0 bg-white dark:bg-gray-800 shadow-lg">
                    <CardContent className="p-8">
                      <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                      <div className="text-4xl font-bold text-foreground mb-2">
                        {stat.value.toLocaleString()}{stat.suffix}
                      </div>
                      <div className="text-muted-foreground font-medium">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </StaggeredFadeIn>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Nuestra misión y visión
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Construimos el futuro del sector inmobiliario con tecnología y servicio humano
                  </p>
                </div>
              </FadeIn>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <ScaleIn delay={400}>
                  <Card className="h-full border-0 bg-gradient-to-br from-primary/5 to-primary/10">
                    <CardContent className="p-8">
                      <Target className="h-12 w-12 text-primary mb-6" />
                      <h3 className="text-2xl font-bold text-foreground mb-4">Nuestra Misión</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Democratizar el acceso a la vivienda a través de la tecnología, proporcionando 
                        herramientas innovadoras y un servicio excepcional que facilite a cada persona 
                        encontrar su hogar ideal. Creemos que todos merecen un lugar donde construir 
                        sus sueños y memorias.
                      </p>
                    </CardContent>
                  </Card>
                </ScaleIn>

                <ScaleIn delay={600}>
                  <Card className="h-full border-0 bg-gradient-to-br from-secondary/5 to-secondary/10">
                    <CardContent className="p-8">
                      <Globe className="h-12 w-12 text-primary mb-6" />
                      <h3 className="text-2xl font-bold text-foreground mb-4">Nuestra Visión</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Ser la plataforma inmobiliaria líder en Europa, reconocida por nuestra innovación 
                        tecnológica, transparencia y compromiso con la excelencia. Aspiramos a transformar 
                        completamente la experiencia de búsqueda, compra y venta de propiedades.
                      </p>
                    </CardContent>
                  </Card>
                </ScaleIn>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Nuestros valores
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Los principios que guían cada decisión y acción en InmoFind
                  </p>
                </div>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StaggeredFadeIn staggerDelay={200}>
                  {values.map((value, index) => (
                    <Card key={index} className="text-center border-0 bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-8">
                        <value.icon className="h-12 w-12 text-primary mx-auto mb-6" />
                        <h3 className="text-xl font-bold text-foreground mb-4">
                          {value.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </StaggeredFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Nuestro equipo
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Profesionales apasionados por ayudarte a encontrar tu hogar perfecto
                  </p>
                </div>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <StaggeredFadeIn staggerDelay={200}>
                  {teamMembers.map((member, index) => (
                    <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800">
                      <CardContent className="p-6 text-center">
                        <div className="relative mb-6">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {member.name}
                        </h3>
                        <p className="text-primary font-semibold mb-3">
                          {member.role}
                        </p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {member.description}
                        </p>
                        <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <Linkedin className="h-4 w-4 mr-2" />
                          LinkedIn
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </StaggeredFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900/20">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Logros y reconocimientos
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    La excelencia reconocida por la industria y nuestros clientes
                  </p>
                </div>
              </FadeIn>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <StaggeredFadeIn staggerDelay={200}>
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="border-0 bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <achievement.icon className="h-12 w-12 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-xl font-bold text-foreground">
                                {achievement.title}
                              </h3>
                              <Badge variant="outline">{achievement.year}</Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                              {achievement.description}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </StaggeredFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <FadeIn>
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-foreground mb-4">
                    Nuestra historia
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Más de una década construyendo el futuro del sector inmobiliario
                  </p>
                </div>
              </FadeIn>

              <div className="space-y-8">
                <StaggeredFadeIn staggerDelay={300}>
                  {[
                    {
                      year: "2012",
                      title: "Fundación de InmoFind",
                      description: "María García funda InmoFind con la visión de digitalizar el sector inmobiliario español."
                    },
                    {
                      year: "2015",
                      title: "Expansión Nacional",
                      description: "Abrimos oficinas en las principales ciudades de España y alcanzamos 1000 propiedades en cartera."
                    },
                    {
                      year: "2018",
                      title: "Tecnología IA",
                      description: "Implementamos inteligencia artificial para personalizar la búsqueda de propiedades."
                    },
                    {
                      year: "2021",
                      title: "Expansión Europea",
                      description: "Iniciamos operaciones en Portugal, Francia e Italia con oficinas locales."
                    },
                    {
                      year: "2024",
                      title: "Líderes del Mercado",
                      description: "Alcanzamos las 15,000 propiedades vendidas y el 98% de satisfacción del cliente."
                    }
                  ].map((milestone, index) => (
                    <div key={index} className="flex gap-6">
                      <div className="flex-shrink-0 w-20 text-right">
                        <Badge className="bg-primary text-white font-bold">
                          {milestone.year}
                        </Badge>
                      </div>
                      <div className="flex-1 pb-8 border-l border-gray-200 dark:border-gray-700 pl-6 relative">
                        <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </StaggeredFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <FadeIn>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  ¿Listo para encontrar tu hogar perfecto?
                </h2>
                <p className="text-xl mb-8 opacity-90">
                  Únete a las miles de familias que han confiado en nosotros para encontrar su lugar ideal
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" className="px-8 py-3 text-lg">
                    Ver propiedades
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Button size="lg" variant="outline" className="px-8 py-3 text-lg border-white text-white hover:bg-white hover:text-primary">
                    Hablar con un experto
                  </Button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
