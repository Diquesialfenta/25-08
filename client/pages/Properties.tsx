import React, { useState, useMemo } from "react";
import { PropertyFilters } from "@shared/api";
import { mockProperties, cities, propertyTypes, propertyStatuses } from "@shared/mockData";
import { Header } from "@/components/header";
import { PropertyCard } from "@/components/property-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { FadeIn, StaggeredFadeIn } from "@/components/animations";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  MapPin,
  SlidersHorizontal,
  TrendingUp,
  Calendar,
  Home,
  Building,
  DollarSign,
  Square,
  Bed,
  Bath,
  Car,
  X
} from "lucide-react";

type SortOption = 'price-asc' | 'price-desc' | 'date-desc' | 'area-desc' | 'popular';
type ViewMode = 'grid' | 'list';

export default function Properties() {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [areaRange, setAreaRange] = useState([0, 500]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const itemsPerPage = 12;

  // Available amenities for filtering
  const availableAmenities = [
    'Aire acondicionado', 'Calefacción', 'Ascensor', 'Terraza', 'Gimnasio',
    'Piscina', 'Jardín', 'Garaje', 'Portero', 'Parking'
  ];

  // Filter and sort properties
  const filteredAndSortedProperties = useMemo(() => {
    let filtered = mockProperties.filter((property) => {
      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          property.title.toLowerCase().includes(query) ||
          property.location.city.toLowerCase().includes(query) ||
          property.location.address.toLowerCase().includes(query) ||
          property.description.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Basic filters
      if (filters.city && property.location.city !== filters.city) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (filters.status && property.status !== filters.status) return false;
      
      // Price range filter
      if (property.price < priceRange[0] || property.price > priceRange[1]) return false;
      
      // Area range filter
      if (property.features.area < areaRange[0] || property.features.area > areaRange[1]) return false;
      
      // Bedrooms filter
      if (filters.minBedrooms && property.features.bedrooms < filters.minBedrooms) return false;
      if (filters.maxBedrooms && property.features.bedrooms > filters.maxBedrooms) return false;

      // Amenities filter
      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every(amenity => 
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    });

    // Sort properties
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'date-desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'area-desc':
          return b.features.area - a.features.area;
        case 'popular':
          return Math.random() - 0.5; // Random for demo
        default:
          return 0;
      }
    });

    return filtered;
  }, [mockProperties, searchQuery, filters, sortBy, priceRange, areaRange, selectedAmenities]);

  // Paginate results
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedProperties.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedProperties, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedProperties.length / itemsPerPage);

  const handleFilterChange = (newFilters: Partial<PropertyFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
    setPriceRange([0, 1000000]);
    setAreaRange([0, 500]);
    setSelectedAmenities([]);
    setCurrentPage(1);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getSortLabel = (sort: SortOption) => {
    const labels = {
      'price-asc': 'Precio: Menor a Mayor',
      'price-desc': 'Precio: Mayor a Menor',
      'date-desc': 'Más Recientes',
      'area-desc': 'Mayor Área',
      'popular': 'Más Populares'
    };
    return labels[sort];
  };

  const activeFiltersCount = Object.values(filters).filter(Boolean).length + 
    (selectedAmenities.length > 0 ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 1000000 ? 1 : 0) +
    (areaRange[0] > 0 || areaRange[1] < 500 ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <FadeIn>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Explora todas las propiedades
            </h1>
            <p className="text-xl text-muted-foreground">
              Encuentra tu hogar perfecto entre nuestras {mockProperties.length} propiedades disponibles
            </p>
          </div>
        </FadeIn>

        {/* Search and Controls */}
        <FadeIn delay={200}>
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search Bar */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por ubicación, tipo o características..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>

                {/* Controls */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="h-12"
                  >
                    <Filter className="h-4 w-4 mr-2" />
                    Filtros
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>

                  <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                    <SelectTrigger className="w-48 h-12">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date-desc">Más Recientes</SelectItem>
                      <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                      <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                      <SelectItem value="area-desc">Mayor Área</SelectItem>
                      <SelectItem value="popular">Más Populares</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="border rounded-lg p-1 flex">
                    <Button
                      variant={viewMode === 'grid' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          {showFilters && (
            <FadeIn delay={400} className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5" />
                      Filtros
                    </CardTitle>
                    {activeFiltersCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={clearFilters}>
                        <X className="h-4 w-4 mr-2" />
                        Limpiar
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Location Filter */}
                  <div className="space-y-2">
                    <Label>Ubicación</Label>
                    <Select
                      value={filters.city || 'all-cities'}
                      onValueChange={(value) => handleFilterChange({ city: value === 'all-cities' ? undefined : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Todas las ciudades" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-cities">Todas las ciudades</SelectItem>
                        {cities.map(city => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Property Type Filter */}
                  <div className="space-y-2">
                    <Label>Tipo de propiedad</Label>
                    <Select
                      value={filters.type || 'all-types'}
                      onValueChange={(value) => handleFilterChange({ type: value === 'all-types' ? undefined : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Todos los tipos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-types">Todos los tipos</SelectItem>
                        {propertyTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Status Filter */}
                  <div className="space-y-2">
                    <Label>Estado</Label>
                    <Select
                      value={filters.status || 'all-status'}
                      onValueChange={(value) => handleFilterChange({ status: value === 'all-status' ? undefined : value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Venta y Alquiler" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all-status">Venta y Alquiler</SelectItem>
                        {propertyStatuses.map(status => (
                          <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  {/* Price Range */}
                  <div className="space-y-3">
                    <Label>Rango de precio</Label>
                    <div className="px-2">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000000}
                        min={0}
                        step={10000}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>{formatPrice(priceRange[0])}</span>
                        <span>{formatPrice(priceRange[1])}</span>
                      </div>
                    </div>
                  </div>

                  {/* Area Range */}
                  <div className="space-y-3">
                    <Label>Área (m²)</Label>
                    <div className="px-2">
                      <Slider
                        value={areaRange}
                        onValueChange={setAreaRange}
                        max={500}
                        min={0}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>{areaRange[0]} m²</span>
                        <span>{areaRange[1]} m²</span>
                      </div>
                    </div>
                  </div>

                  {/* Bedrooms */}
                  <div className="space-y-2">
                    <Label>Habitaciones</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Select
                        value={filters.minBedrooms?.toString() || 'no-min'}
                        onValueChange={(value) => handleFilterChange({
                          minBedrooms: value === 'no-min' ? undefined : parseInt(value)
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Mín" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no-min">Sin mínimo</SelectItem>
                          {[1, 2, 3, 4, 5].map(num => (
                            <SelectItem key={num} value={num.toString()}>{num}+</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select
                        value={filters.maxBedrooms?.toString() || 'no-max'}
                        onValueChange={(value) => handleFilterChange({
                          maxBedrooms: value === 'no-max' ? undefined : parseInt(value)
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Máx" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no-max">Sin máximo</SelectItem>
                          {[1, 2, 3, 4, 5].map(num => (
                            <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  {/* Amenities */}
                  <div className="space-y-3">
                    <Label>Comodidades</Label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {availableAmenities.map(amenity => (
                        <div key={amenity} className="flex items-center space-x-2">
                          <Checkbox
                            id={amenity}
                            checked={selectedAmenities.includes(amenity)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedAmenities(prev => [...prev, amenity]);
                              } else {
                                setSelectedAmenities(prev => prev.filter(a => a !== amenity));
                              }
                            }}
                          />
                          <Label htmlFor={amenity} className="text-sm font-normal">
                            {amenity}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          )}

          {/* Results */}
          <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
            {/* Results Header */}
            <FadeIn delay={600}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">
                    {filteredAndSortedProperties.length} propiedades encontradas
                  </h2>
                  <p className="text-muted-foreground">
                    Ordenado por: {getSortLabel(sortBy)}
                  </p>
                </div>

                {/* Active Filters */}
                {activeFiltersCount > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
                    {filters.city && (
                      <Badge variant="secondary">
                        {filters.city}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 ml-1"
                          onClick={() => handleFilterChange({ city: undefined })}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    )}
                    {filters.type && (
                      <Badge variant="secondary">
                        {propertyTypes.find(t => t.value === filters.type)?.label}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 ml-1"
                          onClick={() => handleFilterChange({ type: undefined })}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Properties Grid/List */}
            {filteredAndSortedProperties.length > 0 ? (
              <>
                <div className={`
                  ${viewMode === 'grid' 
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                    : 'space-y-6'
                  }
                `}>
                  <StaggeredFadeIn staggerDelay={100}>
                    {paginatedProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        className={viewMode === 'list' ? 'md:flex md:flex-row md:h-64' : ''}
                      />
                    ))}
                  </StaggeredFadeIn>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <FadeIn delay={800}>
                    <div className="flex justify-center items-center gap-2 mt-12">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                      >
                        Anterior
                      </Button>
                      
                      <div className="flex gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                          <Button
                            key={page}
                            variant={page === currentPage ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="w-10"
                          >
                            {page}
                          </Button>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                      >
                        Siguiente
                      </Button>
                    </div>
                  </FadeIn>
                )}
              </>
            ) : (
              <FadeIn delay={600}>
                <Card className="p-12">
                  <div className="text-center">
                    <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-2xl font-semibold mb-2">
                      No se encontraron propiedades
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Intenta ajustar tus filtros para ver más resultados
                    </p>
                    <Button onClick={clearFilters}>
                      Limpiar todos los filtros
                    </Button>
                  </div>
                </Card>
              </FadeIn>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
