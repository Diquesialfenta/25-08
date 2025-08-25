import React from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FadeIn, StaggeredFadeIn, ScaleIn } from "@/components/animations";
import {
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Code,
  Globe,
  Linkedin,
  Github,
  Coffee,
  Zap,
  Star,
  Clock,
  CheckCircle,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Heart,
  Send
} from "lucide-react";

const skills = [
  "React & TypeScript",
  "Node.js & Express",
  "Full Stack Development",
  "UI/UX Design",
  "Database Design",
  "API Development",
  "Mobile Development",
  "Cloud Infrastructure"
];

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web Completo",
    description: "Aplicaciones web modernas y responsivas con las últimas tecnologías"
  },
  {
    icon: Code,
    title: "Desarrollo de APIs",
    description: "APIs REST robustas y escalables para cualquier tipo de aplicación"
  },
  {
    icon: Briefcase,
    title: "Consultoría Técnica",
    description: "Asesoría en arquitectura de software y mejores prácticas de desarrollo"
  },
  {
    icon: Zap,
    title: "Optimización de Performance",
    description: "Mejoro la velocidad y eficiencia de aplicaciones existentes"
  }
];

const testimonials = [
  {
    name: "Cliente Satisfecho",
    role: "CEO, Startup Tech",
    content: "Excelente trabajo en tiempo y forma. Muy profesional y con gran atención al detalle.",
    rating: 5
  },
  {
    name: "Empresa Local",
    role: "Director de IT",
    content: "Desarrollo increíble que superó nuestras expectativas. Comunicación perfecta durante todo el proyecto.",
    rating: 5
  }
];

export default function Contact() {
  const whatsappNumber = "+51914315249";
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[+\s-]/g, '')}?text=${encodeURIComponent('Hola! Me interesa contactarte para un proyecto. ¿Podrías contarme más sobre tus servicios?')}`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-0">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <FadeIn>
            <div className="relative min-h-[80vh] flex items-center justify-center">
              <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center mb-6">
                  <Badge className="text-sm px-4 py-2" variant="outline">
                    <Coffee className="h-4 w-4 mr-2" />
                    🚀 Disponible para Proyectos
                  </Badge>
                  <Badge className="text-sm px-4 py-2 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" variant="secondary">
                    <Zap className="h-4 w-4 mr-2" />
                    🎯 Demo Gratis en 24h
                  </Badge>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-8 leading-tight">
                  Convirtamos tu{" "}
                  <span className="text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                    Idea
                  </span>
                  {" "}en{" "}
                  <span className="text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                    Realidad
                  </span>
                </h1>

                <p className="text-xl md:text-2xl text-foreground/80 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
                  Desarrollador Full-Stack especializado en crear experiencias digitales
                  excepcionales con React, TypeScript y tecnologías de vanguardia.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                  <Button
                    size="lg"
                    className="text-lg px-10 py-7 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                  >
                    <MessageSquare className="h-6 w-6 mr-3" />
                    Contactar por WhatsApp
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-10 py-7 rounded-full border-2 hover:bg-primary/5 transition-all duration-300">
                    <Mail className="h-6 w-6 mr-3" />
                    Consulta Profesional
                  </Button>
                </div>

                {/* Stats Preview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">25+</div>
                    <div className="text-sm text-muted-foreground font-medium">Proyectos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">3+</div>
                    <div className="text-sm text-muted-foreground font-medium">Años Exp.</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100%</div>
                    <div className="text-sm text-muted-foreground font-medium">Satisfacción</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24h</div>
                    <div className="text-sm text-muted-foreground font-medium">Respuesta</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 -mt-10 relative z-20">
            <FadeIn delay={0}>
              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background border-green-200 dark:border-green-800">
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <MessageSquare className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">WhatsApp</h3>
                  <p className="text-foreground font-semibold text-lg mb-4">{whatsappNumber}</p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    🚀 Respuesta en menos de 2 horas
                    <br />
                    La vía más directa y rápida
                  </p>
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Abrir WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={100}>
              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background border-blue-200 dark:border-blue-800">
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <Mail className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Email Profesional</h3>
                  <p className="text-foreground font-semibold text-lg mb-4">ro951995@gmail.com</p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    💼 Propuestas formales y cotizaciones
                    <br />
                    Proyectos empresariales
                  </p>
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => window.open('mailto:ro951995@gmail.com', '_blank')}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar Email
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={200}>
              <Card className="text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background border-purple-200 dark:border-purple-800">
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <MapPin className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Ubicación</h3>
                  <p className="text-foreground font-semibold text-lg mb-4">Lima, Perú 🇵🇪</p>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    🌍 Trabajo 100% remoto
                    <br />
                    Clientes internacionales
                  </p>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <Clock className="h-4 w-4 mr-2" />
                    UTC-5 (Lima)
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>
          </div>

          {/* About Section */}
          <FadeIn>
            <div className="py-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="secondary">
                  <Star className="h-4 w-4 mr-2" />
                  Desarrollador Profesional
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Sobre Mí
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Apasionado por convertir ideas en experiencias digitales excepcionales
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="space-y-8">
                  <div className="space-y-6 text-foreground">
                    <p className="text-xl leading-relaxed font-light">
                      Soy un <span className="font-semibold text-primary">desarrollador full-stack</span> con más de 3 años de experiencia
                      creando aplicaciones web modernas y escalables que generan resultados reales.
                    </p>
                    <p className="text-lg leading-relaxed">
                      Me especializo en el ecosistema <span className="font-semibold">JavaScript/TypeScript</span>, trabajando
                      tanto en frontend con React y Next.js, como en backend con Node.js
                      y bases de datos modernas.
                    </p>
                    <p className="text-lg leading-relaxed">
                      Mi enfoque va más allá del código: <span className="font-semibold text-primary">entiendo tu negocio</span>
                      &nbsp;y creo soluciones que impulsan el crecimiento y mejoran la experiencia del usuario.
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-6 border border-primary/20">
                    <h4 className="font-bold text-foreground mb-4 text-lg flex items-center">
                      <Code className="h-5 w-5 mr-2 text-primary" />
                      Stack Tecnológico
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="justify-start text-sm py-2">
                          <CheckCircle className="h-3 w-3 mr-2 text-green-600" />
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5" />
                      Experiencia
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-foreground">Desarrollador Full-Stack</h4>
                          <p className="text-muted-foreground">Freelance</p>
                        </div>
                        <Badge variant="outline">2021 - Presente</Badge>
                      </div>
                      <p className="text-sm text-foreground">
                        Desarrollo de aplicaciones web completas para startups y 
                        empresas, desde la conceptualización hasta el despliegue.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      Estadísticas
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">25+</div>
                        <div className="text-sm text-muted-foreground">Proyectos Completados</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">100%</div>
                        <div className="text-sm text-muted-foreground">Clientes Satisfechos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">24h</div>
                        <div className="text-sm text-muted-foreground">Tiempo de Respuesta</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">3+</div>
                        <div className="text-sm text-muted-foreground">Años de Experiencia</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Proceso de Trabajo */}
          <FadeIn>
            <div className="py-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="outline">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Metodología Probada
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Mi Proceso de Trabajo
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Un enfoque sistemático que garantiza resultados excepcionales en cada proyecto
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    step: "01",
                    icon: MessageSquare,
                    title: "Discovery & Análisis",
                    description: "Entendemos tu negocio, objetivos y requerimientos específicos",
                    color: "from-blue-500 to-blue-600"
                  },
                  {
                    step: "02",
                    icon: Code,
                    title: "Diseño & Planificación",
                    description: "Creamos wireframes, prototipos y arquitectura técnica detallada",
                    color: "from-purple-500 to-purple-600"
                  },
                  {
                    step: "03",
                    icon: Zap,
                    title: "Desarrollo & Testing",
                    description: "Codificación con las mejores prácticas y pruebas exhaustivas",
                    color: "from-green-500 to-green-600"
                  },
                  {
                    step: "04",
                    icon: CheckCircle,
                    title: "Lanzamiento & Soporte",
                    description: "Despliegue en producción y soporte continuo post-lanzamiento",
                    color: "from-orange-500 to-orange-600"
                  }
                ].map((phase, index) => (
                  <ScaleIn key={index} delay={index * 0.1}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden">
                      <CardContent className="p-6 text-center relative z-10">
                        <div className="text-6xl font-bold text-muted-foreground/20 absolute top-2 right-4 z-0">
                          {phase.step}
                        </div>
                        <div className={`w-16 h-16 bg-gradient-to-br ${phase.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10`}>
                          <phase.icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground mb-3 relative z-10">
                          {phase.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                          {phase.description}
                        </p>
                      </CardContent>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Demo Gratuito destacado */}
          <FadeIn>
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800 mb-20">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Zap className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  🎯 Demo Gratuito en 24 Horas
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Te creo una landing page básica funcional en menos de 24 horas - completamente gratis.
                  Es mi forma de demostrar la calidad de mi trabajo antes de que tomes cualquier decisión.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">24h</div>
                    <div className="text-sm text-muted-foreground">Entrega rápida</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">100%</div>
                    <div className="text-sm text-muted-foreground">Gratis</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600 mb-2">0</div>
                    <div className="text-sm text-muted-foreground">Compromiso</div>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg"
                  onClick={() => window.open(whatsappUrl, '_blank')}
                >
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Solicitar Demo Gratis
                </Button>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Services */}
          <FadeIn>
            <div className="py-20 bg-gradient-to-br from-secondary/10 via-transparent to-primary/5 rounded-3xl mb-20">
              <div className="text-center mb-16 px-6">
                <Badge className="mb-4" variant="outline">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Servicios Profesionales
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Cómo Puedo Ayudarte
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Soluciones tecnológicas end-to-end que impulsan el crecimiento de tu negocio
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
                {services.map((service, index) => (
                  <ScaleIn key={index} delay={index * 0.1}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-none bg-white/80 dark:bg-background/80 backdrop-blur-sm">
                      <CardContent className="p-8 text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                          <service.icon className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-4">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </CardContent>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Testimonials */}
          <FadeIn>
            <div className="py-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="secondary">
                  <Heart className="h-4 w-4 mr-2" />
                  Testimonios Reales
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Clientes Satisfechos
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  La confianza de mis clientes es mi mejor carta de presentación
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <blockquote className="text-foreground text-lg italic mb-6 leading-relaxed">
                        "{testimonial.content}"
                      </blockquote>
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mr-4">
                          <span className="text-white font-bold text-lg">{testimonial.name.charAt(0)}</span>
                        </div>
                        <div>
                          <div className="font-bold text-foreground text-lg">{testimonial.name}</div>
                          <div className="text-muted-foreground">{testimonial.role}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* FAQ Section */}
          <FadeIn>
            <div className="py-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="secondary">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Preguntas Frecuentes
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Dudas Comunes
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Respuestas claras a las preguntas más frecuentes sobre mis servicios
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {[
                  {
                    question: "¿Cuánto tiempo toma un proyecto completo?",
                    answer: "Los proyectos simples (landing pages) toman 1-2 semanas. Aplicaciones web completas pueden tomar 4-8 semanas dependiendo de la complejidad y funcionalidades requeridas."
                  },
                  {
                    question: "¿Trabajas con clientes internacionales?",
                    answer: "¡Absolutamente! Trabajo con clientes de todo el mundo. Mi horario es UTC-5 (Lima) pero me adapto a diferentes zonas horarias para reuniones y comunicación."
                  },
                  {
                    question: "¿Qué incluye el soporte post-lanzamiento?",
                    answer: "Incluyo 30 días de soporte gratuito para bugs y ajustes menores. También ofrezco planes de mantenimiento mensual para actualizaciones y mejoras continuas."
                  },
                  {
                    question: "¿Cómo funciona el proceso de pago?",
                    answer: "Manejo pagos por etapas: 50% al inicio, 30% a mitad del proyecto y 20% al finalizar. Acepto transferencias bancarias, PayPal y criptomonedas."
                  },
                  {
                    question: "¿Entregas el código fuente completo?",
                    answer: "Sí, siempre. Al finalizar el proyecto recibes todo el código fuente, documentación técnica y accesos completos. Tu proyecto es 100% tuyo."
                  },
                  {
                    question: "¿Ofreces hosting y dominio?",
                    answer: "Te ayudo a configurar hosting en las mejores plataformas (Vercel, Netlify, AWS) y te guío en la compra del dominio. Prefiero que tengas control total de tu infraestructura."
                  }
                ].map((faq, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">
                        {faq.question}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <p className="text-muted-foreground mb-4">
                  ¿Tienes alguna otra pregunta?
                </p>
                <Button variant="outline" onClick={() => window.open(whatsappUrl, '_blank')}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Pregúntame por WhatsApp
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Tecnologías y Herramientas */}
          <FadeIn>
            <div className="py-20 bg-gradient-to-br from-muted/20 via-transparent to-muted/10 rounded-3xl mb-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="outline">
                  <Code className="h-4 w-4 mr-2" />
                  Stack Tecnológico
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Herramientas que Domino
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Tecnologías modernas y probadas para crear soluciones robustas y escalables
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
                {[
                  { name: "React", category: "Frontend" },
                  { name: "TypeScript", category: "Language" },
                  { name: "Node.js", category: "Backend" },
                  { name: "Next.js", category: "Framework" },
                  { name: "PostgreSQL", category: "Database" },
                  { name: "MongoDB", category: "Database" },
                  { name: "TailwindCSS", category: "Styling" },
                  { name: "Express", category: "Backend" },
                  { name: "Prisma", category: "ORM" },
                  { name: "AWS", category: "Cloud" },
                  { name: "Vercel", category: "Hosting" },
                  { name: "Git", category: "Tools" }
                ].map((tech, index) => (
                  <ScaleIn key={index} delay={index * 0.05}>
                    <Card className="text-center p-4 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-white/50 dark:bg-background/50 backdrop-blur-sm">
                      <div className="font-semibold text-foreground text-sm mb-1">
                        {tech.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {tech.category}
                      </div>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* CTA Section */}
          <FadeIn>
            <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  ¿Listo para Empezar tu Proyecto?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Contáctame hoy y convirtamos tu idea en una realidad digital increíble. 
                  Primera consulta completamente gratis.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="text-lg px-8 py-6"
                    onClick={() => window.open(whatsappUrl, '_blank')}
                  >
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Contactar Ahora
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                    <Send className="h-5 w-5 mr-2" />
                    Ver Portafolio
                  </Button>
                </div>
                
                <div className="mt-8 pt-8 border-t border-primary/20">
                  <p className="text-sm text-muted-foreground">
                    También puedes encontrarme en:
                  </p>
                  <div className="flex justify-center gap-4 mt-4">
                    <Button variant="ghost" size="sm">
                      <Github className="h-4 w-4 mr-2" />
                      GitHub
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Linkedin className="h-4 w-4 mr-2" />
                      LinkedIn
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          {/* Garantías y Beneficios */}
          <FadeIn>
            <div className="py-20">
              <div className="text-center mb-16">
                <Badge className="mb-4" variant="secondary">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Garantías Incluidas
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Por Qué Elegirme
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Compromiso total con la calidad y tu satisfacción
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    icon: Clock,
                    title: "Entrega Puntual",
                    description: "Respeto los plazos acordados. Si me retraso, el proyecto sale gratis.",
                    color: "text-blue-600"
                  },
                  {
                    icon: CheckCircle,
                    title: "Código de Calidad",
                    description: "Código limpio, documentado y siguiendo las mejores prácticas de la industria.",
                    color: "text-green-600"
                  },
                  {
                    icon: Heart,
                    title: "Soporte Incluido",
                    description: "30 días de soporte gratuito para ajustes y corrección de bugs.",
                    color: "text-red-600"
                  },
                  {
                    icon: Star,
                    title: "Revisiones Ilimitadas",
                    description: "Ajustes sin costo adicional hasta que estés 100% satisfecho.",
                    color: "text-yellow-600"
                  }
                ].map((benefit, index) => (
                  <ScaleIn key={index} delay={index * 0.1}>
                    <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full">
                      <CardContent className="p-0">
                        <benefit.icon className={`h-12 w-12 mx-auto mb-4 ${benefit.color}`} />
                        <h3 className="text-xl font-bold text-foreground mb-3">
                          {benefit.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {benefit.description}
                        </p>
                      </CardContent>
                    </Card>
                  </ScaleIn>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </main>
    </div>
  );
}
