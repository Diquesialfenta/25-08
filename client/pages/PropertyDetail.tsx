import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { mockProperties } from "@shared/mockData";
import { Header } from "@/components/header";
import { useFavorites } from "@/contexts/FavoritesContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { 
  ArrowLeft, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Calendar,
  Phone,
  Mail,
  MessageSquare,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Building,
  Home,
  TrendingUp,
  Wifi,
  Wind,
  Zap,
  Shield,
  Camera,
  Check
} from "lucide-react";

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);
  const [fullscreenImageIndex, setFullscreenImageIndex] = useState(0);
  const { isFavorite, toggleFavorite } = useFavorites();
  
  // Mortgage Calculator State
  const [propertyPrice, setPropertyPrice] = useState(450000);
  const [downPayment, setDownPayment] = useState(90000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [loanAmount, setLoanAmount] = useState(360000);
  const [interestRate, setInterestRate] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Additional monthly costs
  const [propertyTax, setPropertyTax] = useState(375);
  const [homeInsurance, setHomeInsurance] = useState(186);
  const [hoaFees, setHoaFees] = useState(0);

  const property = useMemo(() => {
    return mockProperties.find(p => p.id === id);
  }, [id]);

  // Calculate mortgage payment
  useMemo(() => {
    if (property) {
      const currentPropertyPrice = propertyPrice || property.price;
      const monthlyRate = interestRate / 100 / 12;
      const numberOfPayments = loanTerm * 12;
      
      if (monthlyRate === 0) {
        setMonthlyPayment(loanAmount / numberOfPayments);
      } else {
        const payment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                       (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        setMonthlyPayment(payment);
      }
    }
  }, [property, loanAmount, interestRate, loanTerm, propertyPrice]);

  // Update calculations when down payment changes
  const handleDownPaymentChange = (value: string) => {
    const dp = parseFloat(value) || 0;
    setDownPayment(dp);
    setDownPaymentPercent((dp / propertyPrice) * 100);
    setLoanAmount(propertyPrice - dp);
  };

  const handleDownPaymentPercentChange = (value: string) => {
    const percent = parseFloat(value) || 0;
    setDownPaymentPercent(percent);
    const dp = (propertyPrice * percent) / 100;
    setDownPayment(dp);
    setLoanAmount(propertyPrice - dp);
  };

  const totalMonthlyPayment = monthlyPayment + propertyTax + homeInsurance + hoaFees;

  // Format phone number for WhatsApp (remove +, spaces, and hyphens)
  const formatPhoneForWhatsApp = (phone: string) => {
    return phone.replace(/[+\s-]/g, '');
  };

  const getWhatsAppUrl = (phone: string) => {
    const cleanPhone = formatPhoneForWhatsApp(phone);
    const message = `Hola, estoy interesado en la propiedad "${property.title}" (Ref: ${property.id}). ¿Podríamos hablar?`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `Mira esta increíble propiedad: ${property.title}`;

    try {
      // Check if Web Share API is available and supported
      if (navigator.share && navigator.canShare) {
        const shareData = {
          title: property.title,
          text: shareText,
          url: shareUrl,
        };

        // Check if the data can be shared
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          return;
        }
      }

      // Fallback: copy to clipboard
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        alert('🔗 Enlace copiado al portapapeles');
      } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          document.execCommand('copy');
          alert('🔗 Enlace copiado al portapapeles');
        } catch (fallbackError) {
          console.error('Fallback copy failed:', fallbackError);
          // Show URL in a prompt as last resort
          prompt('Copia este enlace:', shareUrl);
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error('Error sharing:', error);

      // Final fallback: show URL in prompt
      prompt('Comparte este enlace:', shareUrl);
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Propiedad no encontrada
            </h1>
            <p className="text-muted-foreground mb-8">
              La propiedad que buscas no existe o ha sido eliminada.
            </p>
            <Link to="/">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver al inicio
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const formatPrice = (price: number, currency: string = 'EUR') => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getStatusLabel = (status: string) => {
    return status === 'sale' ? 'Venta' : 'Alquiler';
  };

  const getTypeLabel = (type: string) => {
    const types = {
      apartment: 'Apartamento',
      house: 'Casa',
      condo: 'Condominio',
      commercial: 'Comercial',
      land: 'Terreno'
    };
    return types[type as keyof typeof types] || type;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const openFullscreen = () => {
    setFullscreenImageIndex(currentImageIndex);
    setIsFullscreenOpen(true);
  };

  const closeFullscreen = () => {
    setIsFullscreenOpen(false);
  };

  const nextFullscreenImage = () => {
    setFullscreenImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevFullscreenImage = () => {
    setFullscreenImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a la búsqueda
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-96 lg:h-[500px] overflow-hidden rounded-xl">
                <img
                  src={property.images[currentImageIndex]}
                  alt={`${property.title} - Imagen ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Gallery Navigation */}
                {property.images.length > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute left-4 top-1/2 -translate-y-1/2 glass-effect border-white/20 dark:border-white/10 shadow-lg"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="absolute right-4 top-1/2 -translate-y-1/2 glass-effect border-white/20 dark:border-white/10 shadow-lg"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded-lg text-sm">
                  {currentImageIndex + 1} / {property.images.length}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="glass-effect border-white/20 dark:border-white/10 shadow-lg hover:bg-white/20 dark:hover:bg-white/10"
                    onClick={() => toggleFavorite(property)}
                    title={isFavorite(property.id) ? "Quitar de favoritos" : "Agregar a favoritos"}
                  >
                    <Heart className={`h-4 w-4 transition-colors duration-300 ${
                      isFavorite(property.id) ? 'fill-red-500 text-red-500' : 'text-white'
                    }`} />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="glass-effect border-white/20 dark:border-white/10 shadow-lg hover:bg-white/20 dark:hover:bg-white/10"
                    onClick={handleShare}
                    title="Compartir propiedad"
                  >
                    <Share2 className="h-4 w-4 text-white" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="glass-effect border-white/20 dark:border-white/10 shadow-lg hover:bg-white/20 dark:hover:bg-white/10"
                    onClick={openFullscreen}
                    title="Ver imágenes en pantalla completa"
                  >
                    <Camera className="h-4 w-4 text-white" />
                  </Button>
                </div>

                {/* Property Status Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={property.status === 'sale' ? 'bg-green-600' : 'bg-blue-600'}>
                    {getStatusLabel(property.status)}
                  </Badge>
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {property.images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex 
                          ? 'border-primary' 
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Property Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant={property.status === 'sale' ? 'default' : 'secondary'}>
                    {getStatusLabel(property.status)}
                  </Badge>
                  <Badge variant="outline">
                    {getTypeLabel(property.type)}
                  </Badge>
                  <Badge variant="outline">
                    <Calendar className="h-3 w-3 mr-1" />
                    {property.features.yearBuilt}
                  </Badge>
                </div>

                <h1 className="text-3xl font-bold text-foreground mb-3">
                  {property.title}
                </h1>

                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="h-5 w-5 mr-2" />
                  <span>
                    {property.location.address}, {property.location.city}, {property.location.state}
                  </span>
                </div>

                <div className="text-4xl font-bold text-primary mb-6">
                  {formatPrice(property.price, property.currency)}
                  {property.status === 'rent' && <span className="text-lg text-muted-foreground">/mes</span>}
                </div>
              </div>

              {/* Property Features */}
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {property.features.bedrooms > 0 && (
                      <div className="text-center">
                        <Bed className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold">{property.features.bedrooms}</div>
                        <div className="text-sm text-muted-foreground">Habitaciones</div>
                      </div>
                    )}
                    
                    {property.features.bathrooms > 0 && (
                      <div className="text-center">
                        <Bath className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold">{property.features.bathrooms}</div>
                        <div className="text-sm text-muted-foreground">Baños</div>
                      </div>
                    )}

                    <div className="text-center">
                      <Square className="h-8 w-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">{property.features.area}</div>
                      <div className="text-sm text-muted-foreground">m²</div>
                    </div>

                    {property.features.parking > 0 && (
                      <div className="text-center">
                        <Car className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="text-2xl font-bold">{property.features.parking}</div>
                        <div className="text-sm text-muted-foreground">Parking</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Property Details Tabs */}
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Descripción</TabsTrigger>
                  <TabsTrigger value="amenities">Comodidades</TabsTrigger>
                  <TabsTrigger value="location">Ubicación</TabsTrigger>
                </TabsList>
                
                <TabsContent value="description" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Descripción de la propiedad</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {property.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <h4 className="font-semibold">Detalles de la propiedad</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Tipo:</span>
                              <span>{getTypeLabel(property.type)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Año de construcción:</span>
                              <span>{property.features.yearBuilt}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Área:</span>
                              <span>{property.features.area} m²</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Estado:</span>
                              <span>Excelente</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-semibold">Información adicional</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Orientación:</span>
                              <span>Sur</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Planta:</span>
                              <span>3ª</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Ascensor:</span>
                              <span>Sí</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Calefacción:</span>
                              <span>Individual</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="amenities" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Comodidades y servicios</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {property.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          <span>Portero físico</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          <span>Vigilancia 24h</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          <span>Internet fibra óptica</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-600" />
                          <span>Zona infantil</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="location" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ubicación y transporte</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-muted rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-muted-foreground/25">
                          <div className="text-center">
                            <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <div className="text-sm text-muted-foreground">
                              Mapa interactivo próximamente
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-2">Dirección completa</h4>
                            <div className="text-sm space-y-1">
                              <div>{property.location.address}</div>
                              <div>{property.location.city}, {property.location.state}</div>
                              <div>{property.location.country} {property.location.zipCode}</div>
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold mb-2">Transporte público</h4>
                            <div className="text-sm space-y-1">
                              <div>Metro: Línea 1 - 5 min</div>
                              <div>Bus: Líneas 3, 15, 40 - 2 min</div>
                              <div>Cercanías: R-4 - 10 min</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Mortgage Calculator */}
              {property.status === 'sale' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      Calculadora de Hipoteca
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="property-price">Precio de la propiedad</Label>
                      <Input
                        id="property-price"
                        type="number"
                        value={propertyPrice}
                        onChange={(e) => setPropertyPrice(Number(e.target.value))}
                        placeholder="450000"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label htmlFor="down-payment">Entrada (€)</Label>
                        <Input
                          id="down-payment"
                          type="number"
                          value={downPayment}
                          onChange={(e) => handleDownPaymentChange(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="down-payment-percent">Entrada (%)</Label>
                        <Input
                          id="down-payment-percent"
                          type="number"
                          value={downPaymentPercent.toFixed(1)}
                          onChange={(e) => handleDownPaymentPercentChange(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="loan-amount">Cantidad del préstamo</Label>
                      <Input
                        id="loan-amount"
                        type="number"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        readOnly
                        className="bg-muted"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="interest-rate">Tasa de interés (%)</Label>
                      <Input
                        id="interest-rate"
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="loan-term">Plazo del préstamo</Label>
                      <Select value={loanTerm.toString()} onValueChange={(value) => setLoanTerm(Number(value))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 años</SelectItem>
                          <SelectItem value="20">20 años</SelectItem>
                          <SelectItem value="25">25 años</SelectItem>
                          <SelectItem value="30">30 años</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <h4 className="font-semibold">Costos mensuales adicionales</h4>
                      
                      <div className="space-y-2">
                        <Label htmlFor="property-tax">Impuestos de propiedad (mensual)</Label>
                        <Input
                          id="property-tax"
                          type="number"
                          value={propertyTax}
                          onChange={(e) => setPropertyTax(Number(e.target.value))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="home-insurance">Seguro de hogar (mensual)</Label>
                        <Input
                          id="home-insurance"
                          type="number"
                          value={homeInsurance}
                          onChange={(e) => setHomeInsurance(Number(e.target.value))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="hoa-fees">Gastos de comunidad (mensual)</Label>
                        <Input
                          id="hoa-fees"
                          type="number"
                          value={hoaFees}
                          onChange={(e) => setHoaFees(Number(e.target.value))}
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Principal e Intereses:</span>
                        <span className="font-semibold">{formatPrice(monthlyPayment)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impuestos de propiedad:</span>
                        <span className="font-semibold">{formatPrice(propertyTax)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Seguro de hogar:</span>
                        <span className="font-semibold">{formatPrice(homeInsurance)}</span>
                      </div>
                      {hoaFees > 0 && (
                        <div className="flex justify-between">
                          <span>Gastos de comunidad:</span>
                          <span className="font-semibold">{formatPrice(hoaFees)}</span>
                        </div>
                      )}
                      
                      <Separator />
                      
                      <div className="flex justify-between text-lg font-bold text-primary">
                        <span>Pago mensual total:</span>
                        <span>{formatPrice(totalMonthlyPayment)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Contact Agent Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Agente de contacto</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={property.agent.avatar}
                      alt={property.agent.name}
                      className="w-16 h-16 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{property.agent.name}</div>
                      <div className="text-sm text-muted-foreground">Agente inmobiliario certificado</div>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-xs">★</span>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">(4.9)</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <Button
                      className="w-full"
                      size="lg"
                      onClick={() => window.open(getWhatsAppUrl(property.agent.phone), '_blank')}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      WhatsApp: {property.agent.phone}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      size="lg"
                      onClick={() => window.location.href = `tel:${property.agent.phone}`}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Llamar: {property.agent.phone}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      size="lg"
                      onClick={() => window.location.href = `mailto:${property.agent.email}?subject=Consulta sobre ${property.title}&body=Hola, estoy interesado en la propiedad "${property.title}" (Ref: ${property.id}). Me gustaría recibir más información.`}
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Enviar email
                    </Button>
                  </div>

                  <div className="text-xs text-muted-foreground text-center">
                    Responde en promedio en 2 horas
                  </div>
                </CardContent>
              </Card>

              {/* Property Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Estadísticas de la propiedad</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Días en el mercado:</span>
                    <span className="font-semibold">15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Visitas programadas:</span>
                    <span className="font-semibold">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Veces guardada:</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Precio por m²:</span>
                    <span className="font-semibold">{formatPrice(property.price / property.features.area)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Precio promedio zona:</span>
                      <span>{formatPrice(property.price * 0.9)}</span>
                    </div>
                    <div className="text-xs text-green-600">
                      ↗ Esta propiedad está 10% por encima del promedio
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
