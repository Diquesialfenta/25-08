import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  NewPropertySchema,
  validateStep,
  type NewPropertyFormData,
  ErrorMessages
} from "@shared/propertyValidation";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Euro,
  Bed,
  Bath,
  Square,
  Camera,
  FileText,
  User,
  Shield,
  CheckCircle,
  AlertTriangle,
  Info,
  Upload,
  X,
  Plus
} from "lucide-react";

const TOTAL_STEPS = 5;

const stepTitles = [
  "Información Básica",
  "Precio y Ubicación", 
  "Características y Comodidades",
  "Información Legal y Contacto",
  "Imágenes y Términos"
];

const stepIcons = [Home, MapPin, Bed, FileText, Camera];

export default function PublishProperty() {
  const [currentStep, setCurrentStep] = useState(1);
  const [amenityInput, setAmenityInput] = useState("");
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [imageInput, setImageInput] = useState("");
  const [uploadingImages, setUploadingImages] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const form = useForm<NewPropertyFormData>({
    resolver: zodResolver(NewPropertySchema),
    mode: "onChange",
    defaultValues: {
      currency: "EUR",
      type: "apartment",
      status: "sale",
      title: "",
      description: "",
      features: {
        bedrooms: 1,
        bathrooms: 1,
        area: 50,
        parking: 0,
        yearBuilt: undefined,
      },
      amenities: [],
      images: [],
      location: {
        address: "",
        city: "",
        state: "",
        country: "España",
        zipCode: "",
      },
      agent: {
        name: "",
        phone: "",
        email: "",
        license: "",
        avatar: "",
        company: "",
      },
      legalInfo: {
        propertyId: "",
        taxId: "",
        ownershipType: "full_ownership",
        mortgageStatus: "unknown",
        communityFees: undefined,
        propertyTax: undefined,
        energyCertificate: "pending",
        availableFrom: undefined,
        minimumRentPeriod: undefined,
      },
      detailedInfo: {
        condition: "good",
        petPolicy: "not_allowed",
        smokingPolicy: "not_allowed",
      },
      contactInfo: {
        preferredContactMethod: "any",
        availableHours: "",
        languages: undefined,
        showPhonePublicly: true,
        allowDirectContact: true,
      },
      terms: {
        ownershipConfirmed: false,
        accurateInfo: false,
        legalCompliance: false,
        dataUsageConsent: false,
      },
    },
  });

  const nextStep = async () => {
    const currentData = form.getValues();
    const validation = validateStep(currentStep, currentData);

    if (validation.success) {
      setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
    } else {
      // Debug: mostrar errores de validación
      console.log('Validation failed for step', currentStep, validation.error);
      console.log('Current form data:', currentData);

      // Permitir avanzar temporalmente para debugging
      const userWantsToSkip = confirm(`Validación fallida en paso ${currentStep}. ¿Quieres avanzar de todas formas? (temporal para debugging)`);

      if (userWantsToSkip) {
        setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
      } else {
        // Forzar validación de campos del paso actual
        await form.trigger();
      }
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: NewPropertyFormData) => {
    try {
      // Aquí enviarías los datos al servidor
      console.log("Datos de la propiedad:", data);
      alert("¡Propiedad publicada exitosamente!");
    } catch (error) {
      console.error("Error al publicar:", error);
      alert("Error al publicar la propiedad");
    }
  };

  const addAmenity = () => {
    if (amenityInput.trim()) {
      const current = form.getValues("amenities") || [];
      form.setValue("amenities", [...current, amenityInput.trim()]);
      setAmenityInput("");
    }
  };

  const removeAmenity = (index: number) => {
    const current = form.getValues("amenities") || [];
    form.setValue("amenities", current.filter((_, i) => i !== index));
  };

  const addImage = () => {
    if (imageInput.trim()) {
      const current = form.getValues("images") || [];
      form.setValue("images", [...current, imageInput.trim()]);
      setImageUrls([...imageUrls, imageInput.trim()]);
      setImageInput("");
    }
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const current = form.getValues("images") || [];

    // Validar que no se exceda el límite total
    if (current.length >= 20) {
      alert('Máximo 20 imágenes permitidas');
      return;
    }

    // Validar que no se exceda el límite con las nuevas imágenes
    const remainingSlots = 20 - current.length;
    if (files.length > remainingSlots) {
      alert(`Solo puedes agregar ${remainingSlots} imágenes más. Tienes ${current.length} imágenes cargadas.`);
      return;
    }

    setUploadingImages(true);
    const newImages: string[] = [];
    const errors: string[] = [];

    try {
      setUploadProgress(0);

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setUploadProgress(((i + 1) / files.length) * 50); // Primera mitad del progreso

        // Validar tipo de archivo
        if (!file.type.startsWith('image/')) {
          errors.push(`"${file.name}" no es una imagen válida`);
          continue;
        }

        // Validar tipos específicos permitidos
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
        if (!allowedTypes.includes(file.type)) {
          errors.push(`"${file.name}" tipo no soportado. Usa JPG, PNG, WEBP o GIF`);
          continue;
        }

        // Validar tamaño (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          errors.push(`"${file.name}" es demasiado grande (${(file.size / 1024 / 1024).toFixed(1)}MB). Máximo 10MB`);
          continue;
        }

        // Convertir a base64
        const base64 = await fileToBase64(file);
        newImages.push(base64);
        setUploadProgress(((i + 1) / files.length) * 100); // Progreso completo
      }

      // Mostrar errores si los hay
      if (errors.length > 0) {
        alert('Algunos archivos no se pudieron procesar:\n' + errors.join('\n'));
      }

      // Actualizar formulario solo si hay imágenes válidas
      if (newImages.length > 0) {
        const allImages = [...current, ...newImages];
        form.setValue("images", allImages);
        setImageUrls(allImages);

        // Mensaje de éxito
        if (newImages.length === 1) {
          alert('¡Imagen agregada exitosamente!');
        } else {
          alert(`¡${newImages.length} imágenes agregadas exitosamente!`);
        }
      }

    } catch (error) {
      console.error('Error al procesar imágenes:', error);
      alert('Error al procesar las imágenes. Inténtalo de nuevo.');
    } finally {
      setUploadingImages(false);
      setUploadProgress(0);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const removeImage = (index: number) => {
    const current = form.getValues("images") || [];
    form.setValue("images", current.filter((_, i) => i !== index));
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Home className="h-12 w-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">Información Básica</h2>
              <p className="text-muted-foreground">Comencemos con los datos esenciales de tu propiedad</p>
            </div>

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título de la propiedad *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Moderno apartamento en centro de Madrid con terraza"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Título atractivo que describa tu propiedad (10-100 caracteres)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción detallada *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe tu propiedad en detalle: ubicación, características especiales, estado, etc."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Descripción completa (50-2000 caracteres). Incluye detalles que atraigan a compradores/inquilinos.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de propiedad *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona el tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="apartment">Apartamento</SelectItem>
                        <SelectItem value="house">Casa</SelectItem>
                        <SelectItem value="condo">Condominio</SelectItem>
                        <SelectItem value="commercial">Comercial</SelectItem>
                        <SelectItem value="land">Terreno</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de operación *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Venta o alquiler" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="sale">Venta</SelectItem>
                        <SelectItem value="rent">Alquiler</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Euro className="h-12 w-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">Precio y Ubicación</h2>
              <p className="text-muted-foreground">Información financiera y de localización</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Precio *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="450000"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormDescription>
                      {form.watch("status") === "rent" ? "Precio mensual" : "Precio de venta"}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Moneda *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Ubicación de la propiedad</h3>
              
              <FormField
                control={form.control}
                name="location.address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dirección completa *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Calle Gran Vía 123, 4º B"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="location.city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ciudad *</FormLabel>
                      <FormControl>
                        <Input placeholder="Madrid" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location.state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Provincia/Estado *</FormLabel>
                      <FormControl>
                        <Input placeholder="Madrid" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="location.zipCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Código postal *</FormLabel>
                      <FormControl>
                        <Input placeholder="28013" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Bed className="h-12 w-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">Características y Comodidades</h2>
              <p className="text-muted-foreground">Detalles técnicos y servicios incluidos</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <FormField
                control={form.control}
                name="features.bedrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Habitaciones *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="20"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="features.bathrooms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Baños *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0.5"
                        max="20"
                        step="0.5"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="features.area"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Área (m²) *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="10000"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="features.parking"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parking *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="20"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="features.yearBuilt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Año de construcción</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1800"
                        max={new Date().getFullYear() + 2}
                        placeholder="2020"
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="detailedInfo.condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estado de la propiedad *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="new">Nuevo</SelectItem>
                        <SelectItem value="excellent">Excelente</SelectItem>
                        <SelectItem value="good">Bueno</SelectItem>
                        <SelectItem value="needs_renovation">Necesita renovación</SelectItem>
                        <SelectItem value="to_renovate">A reformar</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Comodidades y servicios</h3>
              
              <div className="flex gap-2">
                <Input
                  placeholder="Agregar comodidad (ej: Piscina, Gimnasio, etc.)"
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
                />
                <Button type="button" onClick={addAmenity}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {form.watch("amenities")?.map((amenity, index) => (
                  <Badge key={index} variant="secondary" className="gap-1">
                    {amenity}
                    <button
                      type="button"
                      onClick={() => removeAmenity(index)}
                      className="ml-1 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <FileText className="h-12 w-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">Información Legal y Contacto</h2>
              <p className="text-muted-foreground">Datos legales y de contacto requeridos</p>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                Esta información es requerida por ley y debe ser veraz y actualizada.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Información Legal</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="legalInfo.propertyId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Referencia catastral *</FormLabel>
                      <FormControl>
                        <Input placeholder="1234567890123456789012" {...field} />
                      </FormControl>
                      <FormDescription>
                        Número de identificación oficial de la propiedad
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="legalInfo.taxId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Referencia fiscal *</FormLabel>
                      <FormControl>
                        <Input placeholder="TAX123456789" {...field} />
                      </FormControl>
                      <FormDescription>
                        Número de referencia fiscal de la propiedad
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="legalInfo.energyCertificate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Certificado energético *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="A">A (Muy eficiente)</SelectItem>
                          <SelectItem value="B">B</SelectItem>
                          <SelectItem value="C">C</SelectItem>
                          <SelectItem value="D">D</SelectItem>
                          <SelectItem value="E">E</SelectItem>
                          <SelectItem value="F">F</SelectItem>
                          <SelectItem value="G">G (Poco eficiente)</SelectItem>
                          <SelectItem value="pending">En trámite</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Información del Agente</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="agent.name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre completo *</FormLabel>
                      <FormControl>
                        <Input placeholder="Juan Pérez García" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agent.phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teléfono *</FormLabel>
                      <FormControl>
                        <Input placeholder="+34 666 123 456" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agent.email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input placeholder="juan@inmobiliaria.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agent.license"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Número de licencia</FormLabel>
                      <FormControl>
                        <Input placeholder="API-1234567" value={field.value ?? ""} onChange={field.onChange} />
                      </FormControl>
                      <FormDescription>
                        Licencia de agente inmobiliario (opcional)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Preferencias de Contacto</h3>
              
              <FormField
                control={form.control}
                name="contactInfo.showPhonePublicly"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Mostrar teléfono públicamente</FormLabel>
                      <FormDescription>
                        Los usuarios podrán ver tu número de teléfono
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contactInfo.allowDirectContact"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Permitir contacto directo</FormLabel>
                      <FormDescription>
                        Los usuarios podrán contactarte directamente sin intermediarios
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Camera className="h-12 w-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">Imágenes y Términos</h2>
              <p className="text-muted-foreground">Fotos de la propiedad y aceptación de términos</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Imágenes de la propiedad</h3>
              
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Las imágenes son fundamentales para atraer compradores. Asegúrate de que sean de alta calidad y muestren las mejores características de la propiedad.
                </AlertDescription>
              </Alert>

              {/* Subida de archivos desde dispositivo */}
              <div className="space-y-4">
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragging
                      ? 'border-primary bg-primary/5'
                      : 'border-muted-foreground/25 hover:border-muted-foreground/50'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="image-upload"
                    disabled={uploadingImages || (form.watch("images")?.length ?? 0) >= 20}
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <div className="space-y-2">
                      <Upload className={`h-12 w-12 mx-auto transition-colors ${
                        isDragging ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <div className="text-lg font-medium">
                        {uploadingImages ? `Procesando imágenes... ${Math.round(uploadProgress)}%` :
                         isDragging ? 'Suelta las imágenes aquí' :
                         (form.watch("images")?.length ?? 0) >= 20 ? 'Límite de imágenes alcanzado' :
                         'Seleccionar imágenes'}
                      </div>

                      {uploadingImages && (
                        <div className="w-full bg-muted rounded-full h-2 mt-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      )}

                      <div className="text-sm text-muted-foreground">
                        {(form.watch("images")?.length ?? 0) >= 20 ?
                          'Has alcanzado el límite máximo de imágenes' :
                          'Arrastra archivos aquí o haz clic para seleccionar'
                        }
                      </div>
                      <div className="text-xs text-muted-foreground">
                        PNG, JPG, WEBP hasta 10MB. Máximo 20 imágenes.
                      </div>
                    </div>
                  </label>
                </div>

                <div className="text-center text-sm text-muted-foreground">o</div>

                {/* Opción de URL manual */}
                <div className="flex gap-2">
                  <Input
                    placeholder="URL de la imagen (https://...)"
                    value={imageInput}
                    onChange={(e) => setImageInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                  />
                  <Button type="button" onClick={addImage} variant="outline">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Contador de imágenes */}
              {form.watch("images")?.length > 0 && (
                <div className="text-sm text-muted-foreground">
                  {form.watch("images").length} de 20 imágenes máximo
                </div>
              )}

              {/* Vista previa de imágenes */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {form.watch("images")?.map((url, index) => (
                  <div key={index} className="relative group border rounded-lg overflow-hidden bg-muted">
                    <img
                      src={url}
                      alt={`Imagen ${index + 1}`}
                      className="w-full h-32 object-cover transition-transform group-hover:scale-105"
                      onError={() => {
                        console.log(`Error loading image: ${url}`);
                      }}
                    />

                    {/* Overlay con acciones */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => removeImage(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Número de imagen */}
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {index + 1}
                    </div>

                    {/* Imagen principal indicator */}
                    {index === 0 && (
                      <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                        Principal
                      </div>
                    )}
                  </div>
                ))}

                {/* Placeholder para agregar más imágenes */}
                {(!form.watch("images") || form.watch("images").length < 20) && (
                  <label
                    htmlFor="image-upload"
                    className="border-2 border-dashed border-muted-foreground/25 rounded-lg h-32 flex items-center justify-center cursor-pointer hover:border-muted-foreground/50 transition-colors"
                  >
                    <div className="text-center">
                      <Plus className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                      <div className="text-xs text-muted-foreground">Agregar más</div>
                    </div>
                  </label>
                )}
              </div>

              {/* Ayuda y consejos */}
              {form.watch("images")?.length > 0 && (
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>• La primera imagen será la imagen principal de la propiedad</p>
                  <p>• Arrastra las imágenes para reordenarlas (próximamente)</p>
                  <p>• Recomendamos al menos 5 imágenes para mayor atractivo</p>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Términos y Condiciones</h3>
              
              <FormField
                control={form.control}
                name="terms.ownershipConfirmed"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Confirmo que soy el propietario legal de esta propiedad *
                      </FormLabel>
                      <FormDescription>
                        Declaro bajo juramento que tengo los derechos legales para publicar y comercializar esta propiedad.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="terms.accurateInfo"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Confirmo que toda la información proporcionada es veraz *
                      </FormLabel>
                      <FormDescription>
                        La información, precios, características y fotos corresponden fielmente a la realidad de la propiedad.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="terms.legalCompliance"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Acepto cumplir con todas las obligaciones legales *
                      </FormLabel>
                      <FormDescription>
                        Me comprometo a cumplir con la normativa de vivienda, certificados energéticos, y demás requisitos legales.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="terms.dataUsageConsent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        Acepto el tratamiento de mis datos personales *
                      </FormLabel>
                      <FormDescription>
                        Consiento el uso de mis datos para la publicación y gestión de la propiedad según la política de privacidad.
                      </FormDescription>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Publicar Propiedad
            </h1>
            <p className="text-muted-foreground">
              Complete el formulario para publicar su propiedad en nuestro portal
            </p>
          </div>

          {/* Progress */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Progreso</span>
                  <span className="text-sm text-muted-foreground">
                    Paso {currentStep} de {TOTAL_STEPS}
                  </span>
                </div>
                <Progress value={progress} className="w-full" />
                
                <div className="flex justify-between">
                  {stepTitles.map((title, index) => {
                    const stepNumber = index + 1;
                    const StepIcon = stepIcons[index];
                    const isCompleted = stepNumber < currentStep;
                    const isCurrent = stepNumber === currentStep;
                    
                    return (
                      <div key={stepNumber} className="flex flex-col items-center space-y-2">
                        <div className={`
                          flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                          ${isCompleted ? 'bg-primary border-primary text-primary-foreground' : 
                            isCurrent ? 'border-primary text-primary' : 'border-muted text-muted-foreground'}
                        `}>
                          {isCompleted ? (
                            <CheckCircle className="h-5 w-5" />
                          ) : (
                            <StepIcon className="h-5 w-5" />
                          )}
                        </div>
                        <span className={`text-xs text-center max-w-20 ${
                          isCurrent ? 'text-foreground font-medium' : 'text-muted-foreground'
                        }`}>
                          {title}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <Card>
                <CardContent className="p-6">
                  {renderStepContent()}
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Anterior
                </Button>

                {currentStep < TOTAL_STEPS ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2"
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="flex items-center gap-2"
                    disabled={!form.formState.isValid}
                  >
                    <Upload className="h-4 w-4" />
                    Publicar Propiedad
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </div>
      </main>
    </div>
  );
}
