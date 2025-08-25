import { z } from 'zod';

// Esquemas de validación para tipos específicos
export const PropertyTypeSchema = z.enum(['apartment', 'house', 'condo', 'commercial', 'land']);
export const PropertyStatusSchema = z.enum(['sale', 'rent']);
export const CurrencySchema = z.enum(['EUR', 'USD', 'GBP']);

// Esquema para coordenadas geográficas
export const CoordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

// Esquema para la ubicación
export const LocationSchema = z.object({
  address: z.string().min(5, 'La dirección debe tener al menos 5 caracteres'),
  city: z.string().min(2, 'La ciudad debe tener al menos 2 caracteres'),
  state: z.string().min(2, 'El estado/provincia debe tener al menos 2 caracteres'),
  country: z.string().min(2, 'El país debe tener al menos 2 caracteres'),
  zipCode: z.string().min(3, 'El código postal debe tener al menos 3 caracteres'),
  coordinates: CoordinatesSchema.optional(),
});

// Esquema para características de la propiedad
export const FeaturesSchema = z.object({
  bedrooms: z.number().min(0).max(20, 'Máximo 20 habitaciones'),
  bathrooms: z.number().min(0.5).max(20, 'Mínimo 0.5 baños, máximo 20'),
  area: z.number().min(1, 'El área debe ser mayor a 1 m²').max(10000, 'Área máxima 10,000 m²'),
  parking: z.number().min(0).max(20, 'Máximo 20 espacios de parking'),
  yearBuilt: z.number()
    .min(1800, 'Año de construcción no puede ser menor a 1800')
    .max(new Date().getFullYear() + 2, 'Año de construcción no puede ser futuro')
    .optional(),
  totalFloors: z.number().min(1).max(100, 'Máximo 100 pisos').optional(),
  floor: z.number().min(0).max(100, 'Piso máximo 100').optional(),
  terraceArea: z.number().min(0).max(1000, 'Área de terraza máxima 1,000 m²').optional(),
  gardenArea: z.number().min(0).max(5000, 'Área de jardín máxima 5,000 m²').optional(),
});

// Esquema para información del agente
export const AgentSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Formato de teléfono inválido'),
  email: z.string().email('Email inválido'),
  avatar: z.string().url('URL de avatar inválida').optional(),
  license: z.string().min(3, 'Número de licencia de agente requerido').optional(),
  company: z.string().min(2, 'Nombre de la empresa').optional(),
});

// Esquema para información legal y financiera
export const LegalInfoSchema = z.object({
  propertyId: z.string().min(3, 'ID catastral/registro requerido'),
  taxId: z.string().min(3, 'Número de referencia catastral requerido'),
  ownershipType: z.enum(['full_ownership', 'leasehold', 'cooperative', 'timeshare']),
  mortgageStatus: z.enum(['mortgage_free', 'mortgaged', 'unknown']),
  communityFees: z.number().min(0, 'Gastos de comunidad no pueden ser negativos').optional(),
  propertyTax: z.number().min(0, 'Impuesto de propiedad no puede ser negativo').optional(),
  energyCertificate: z.enum(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'pending']),
  availableFrom: z.string().datetime().optional(),
  minimumRentPeriod: z.number().min(1).max(60, 'Período mínimo de alquiler máximo 60 meses').optional(),
});

// Esquema para información adicional detallada
export const DetailedInfoSchema = z.object({
  orientation: z.enum(['north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest']).optional(),
  condition: z.enum(['new', 'excellent', 'good', 'needs_renovation', 'to_renovate']),
  heating: z.enum(['central', 'individual', 'electric', 'gas', 'oil', 'solar', 'none']).optional(),
  cooling: z.enum(['central_ac', 'split_units', 'window_units', 'none']).optional(),
  flooring: z.array(z.enum(['hardwood', 'tile', 'carpet', 'laminate', 'marble', 'concrete'])).optional(),
  windows: z.enum(['single', 'double', 'triple', 'acoustic']).optional(),
  securityFeatures: z.array(z.string()).optional(),
  accessibility: z.array(z.enum(['wheelchair_accessible', 'elevator', 'ramp', 'accessible_bathroom'])).optional(),
  petPolicy: z.enum(['allowed', 'not_allowed', 'cats_only', 'dogs_only', 'small_pets_only']).optional(),
  smokingPolicy: z.enum(['allowed', 'not_allowed', 'designated_areas']).optional(),
});

// Esquema principal para nueva propiedad
export const NewPropertySchema = z.object({
  // Información básica
  title: z.string().min(10, 'El título debe tener al menos 10 caracteres').max(100, 'Máximo 100 caracteres'),
  description: z.string().min(50, 'La descripción debe tener al menos 50 caracteres').max(2000, 'Máximo 2000 caracteres'),
  price: z.number().min(1, 'El precio debe ser mayor a 0').max(100000000, 'Precio máximo 100 millones'),
  currency: CurrencySchema,
  type: PropertyTypeSchema,
  status: PropertyStatusSchema,
  
  // Ubicación
  location: LocationSchema,
  
  // Características
  features: FeaturesSchema,
  
  // Información del agente
  agent: AgentSchema,
  
  // Comodidades
  amenities: z.array(z.string()).min(1, 'Debe incluir al menos una comodidad'),
  
  // Imágenes (URLs o archivos)
  images: z.array(z.string().url('URL de imagen inválida')).min(1, 'Debe incluir al menos una imagen').max(20, 'Máximo 20 imágenes'),
  
  // Información legal y financiera
  legalInfo: LegalInfoSchema,
  
  // Información detallada
  detailedInfo: DetailedInfoSchema,
  
  // Términos y condiciones
  terms: z.object({
    ownershipConfirmed: z.boolean().refine(val => val === true, 'Debe confirmar la propiedad de la inmueble'),
    accurateInfo: z.boolean().refine(val => val === true, 'Debe confirmar que la información es veraz'),
    legalCompliance: z.boolean().refine(val => val === true, 'Debe confirmar cumplimiento legal'),
    dataUsageConsent: z.boolean().refine(val => val === true, 'Debe aceptar el uso de datos'),
  }),
  
  // Información de contacto adicional
  contactInfo: z.object({
    preferredContactMethod: z.enum(['phone', 'email', 'whatsapp', 'any']),
    availableHours: z.string().optional(),
    languages: z.array(z.string()).optional(),
    showPhonePublicly: z.boolean(),
    allowDirectContact: z.boolean(),
  }),
});

// Tipo TypeScript inferido del esquema
export type NewPropertyFormData = z.infer<typeof NewPropertySchema>;

// Esquemas para validación paso a paso
export const BasicInfoSchema = NewPropertySchema.pick({
  title: true,
  description: true,
  type: true,
  status: true,
});

export const PriceLocationSchema = NewPropertySchema.pick({
  price: true,
  currency: true,
  location: true,
});

export const FeaturesAmenitiesSchema = NewPropertySchema.pick({
  features: true,
  amenities: true,
  detailedInfo: true,
});

export const LegalContactSchema = NewPropertySchema.pick({
  legalInfo: true,
  agent: true,
  contactInfo: true,
});

export const ImagesTermsSchema = NewPropertySchema.pick({
  images: true,
  terms: true,
});

// Funciones de validación helper
export const validateStep = (step: number, data: Partial<NewPropertyFormData>) => {
  switch (step) {
    case 1:
      return BasicInfoSchema.safeParse(data);
    case 2:
      return PriceLocationSchema.safeParse(data);
    case 3:
      return FeaturesAmenitiesSchema.safeParse(data);
    case 4:
      return LegalContactSchema.safeParse(data);
    case 5:
      return ImagesTermsSchema.safeParse(data);
    default:
      return { success: false, error: { errors: [{ message: 'Paso inválido' }] } };
  }
};

// Mensajes de error personalizados
export const ErrorMessages = {
  required: 'Este campo es obligatorio',
  minLength: (min: number) => `Mínimo ${min} caracteres`,
  maxLength: (max: number) => `Máximo ${max} caracteres`,
  invalidEmail: 'Email inválido',
  invalidPhone: 'Formato de teléfono inválido',
  invalidUrl: 'URL inválida',
  invalidNumber: 'Debe ser un número válido',
  minValue: (min: number) => `Valor mínimo: ${min}`,
  maxValue: (max: number) => `Valor máximo: ${max}`,
};
