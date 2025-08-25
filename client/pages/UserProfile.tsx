import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useFavorites } from "@/contexts/FavoritesContext";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  Eye,
  Bell,
  Shield,
  Edit3,
  Camera,
  Save,
  X,
  Building,
  Star,
  Plus,
  Home
} from "lucide-react";

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const { favorites, removeFromFavorites, favoritesCount } = useFavorites();

  const [userInfo, setUserInfo] = useState({
    name: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+34 666 789 123",
    address: "Calle Mayor 45, Madrid, 28013",
    bio: "Inversor inmobiliario con más de 5 años de experiencia en el mercado español. Interesado en propiedades residenciales y comerciales.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    joinDate: "Marzo 2023"
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    marketing: false
  });

  const [userProperties, setUserProperties] = useState([
    {
      id: "user-1",
      title: "Mi Casa en Las Rozas",
      price: "650.000 €",
      location: "Las Rozas, Madrid",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300",
      status: "Venta",
      views: 156,
      inquiries: 12,
      published: "Hace 2 semanas"
    },
    {
      id: "user-2",
      title: "Apartamento Familiar",
      price: "1.200 €/mes",
      location: "Chamberí, Madrid",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300",
      status: "Alquiler",
      views: 89,
      inquiries: 7,
      published: "Hace 1 mes"
    },
    {
      id: "user-3",
      title: "Estudio Cerca Universidad",
      price: "750 €/mes",
      location: "Moncloa, Madrid",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300",
      status: "Alquiler",
      views: 234,
      inquiries: 18,
      published: "Hace 3 días"
    }
  ]);

  const [savedSearches, setSavedSearches] = useState([
    {
      id: 1,
      name: "Apartamentos Madrid Centro",
      criteria: "2-3 hab, 300.000-500.000€, Madrid Centro",
      results: 15,
      lastUpdate: "Hace 2 días"
    },
    {
      id: 2,
      name: "Casas Barcelona",
      criteria: "Casa, 400.000-700.000€, Barcelona",
      results: 8,
      lastUpdate: "Hace 1 semana"
    }
  ]);

  const recentlyViewed = [
    {
      id: "4",
      title: "Ático con Vistas al Mar",
      price: "1.850 €/mes",
      location: "Málaga",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=300",
      viewedAt: "Hace 2 horas"
    },
    {
      id: "6",
      title: "Chalet Independiente",
      price: "750.000 €",
      location: "Bilbao",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300",
      viewedAt: "Ayer"
    }
  ];

  const handleSave = () => {
    // Aquí se enviarían los datos al servidor
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Restaurar datos originales si es necesario
    setIsEditing(false);
  };

  const removeFavorite = (propertyId: string) => {
    removeFromFavorites(propertyId);
  };

  const removeSearch = (searchId: number) => {
    setSavedSearches(prev => prev.filter(search => search.id !== searchId));
  };

  const goToFavorites = () => {
    setActiveTab("favorites");
  };

  const goToMyProperties = () => {
    setActiveTab("properties");
  };

  const togglePropertyStatus = (propertyId: string) => {
    setUserProperties(prev => prev.map(prop =>
      prop.id === propertyId
        ? { ...prop, status: prop.status === "Activa" ? "Pausada" : "Activa" }
        : prop
    ));
  };

  const deleteProperty = (propertyId: string) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta propiedad?")) {
      setUserProperties(prev => prev.filter(prop => prop.id !== propertyId));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header del perfil */}
          <div className="mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={userInfo.avatar} alt={userInfo.name} />
                      <AvatarFallback className="text-2xl">
                        {userInfo.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button
                        size="icon"
                        variant="outline"
                        className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-4">
                        <Input
                          value={userInfo.name}
                          onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                          className="text-2xl font-bold"
                        />
                        <Textarea
                          value={userInfo.bio}
                          onChange={(e) => setUserInfo(prev => ({ ...prev, bio: e.target.value }))}
                          placeholder="Cuéntanos sobre ti..."
                          rows={3}
                        />
                      </div>
                    ) : (
                      <div>
                        <h1 className="text-3xl font-bold text-foreground mb-2">
                          {userInfo.name}
                        </h1>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {userInfo.bio}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Miembro desde {userInfo.joinDate}
                      </div>
                      <Badge variant="secondary">
                        <Star className="h-3 w-3 mr-1" />
                        Usuario Verificado
                      </Badge>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} size="sm">
                          <Save className="h-4 w-4 mr-2" />
                          Guardar
                        </Button>
                        <Button onClick={handleCancel} variant="outline" size="sm">
                          <X className="h-4 w-4 mr-2" />
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                        <Edit3 className="h-4 w-4 mr-2" />
                        Editar perfil
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Acciones rápidas */}
          <div className="mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <Link to="/publish" className="flex-1">
                    <Button className="w-full h-16 text-lg">
                      <Plus className="h-6 w-6 mr-3" />
                      Publicar Nueva Propiedad
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="flex-1 h-16 text-lg"
                    onClick={goToFavorites}
                  >
                    <Heart className="h-6 w-6 mr-3" />
                    Gestionar Favoritos ({favoritesCount})
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-16 text-lg"
                    onClick={goToMyProperties}
                  >
                    <Home className="h-6 w-6 mr-3" />
                    Ver Mis Propiedades ({userProperties.length})
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contenido con tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Resumen</TabsTrigger>
              <TabsTrigger value="favorites">Favoritos</TabsTrigger>
              <TabsTrigger value="properties">Mis Propiedades</TabsTrigger>
              <TabsTrigger value="searches">Búsquedas</TabsTrigger>
              <TabsTrigger value="settings">Configuración</TabsTrigger>
            </TabsList>

            {/* Tab: Resumen */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Información personal */}
                <div className="lg:col-span-2 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Información Personal</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isEditing ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              value={userInfo.email}
                              onChange={(e) => setUserInfo(prev => ({ ...prev, email: e.target.value }))}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Teléfono</Label>
                            <Input
                              id="phone"
                              value={userInfo.phone}
                              onChange={(e) => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
                            />
                          </div>
                          <div className="md:col-span-2 space-y-2">
                            <Label htmlFor="address">Dirección</Label>
                            <Input
                              id="address"
                              value={userInfo.address}
                              onChange={(e) => setUserInfo(prev => ({ ...prev, address: e.target.value }))}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-muted-foreground" />
                            <span>{userInfo.email}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="h-5 w-5 text-muted-foreground" />
                            <span>{userInfo.phone}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-muted-foreground" />
                            <span>{userInfo.address}</span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Actividad reciente */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Propiedades Vistas Recientemente</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentlyViewed.map((property) => (
                          <div key={property.id} className="flex items-center gap-4 p-3 rounded-lg border">
                            <img
                              src={property.image}
                              alt={property.title}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold">{property.title}</h4>
                              <p className="text-sm text-muted-foreground">{property.location}</p>
                              <p className="font-semibold text-primary">{property.price}</p>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {property.viewedAt}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Estadísticas */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Estadísticas</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span className="flex items-center gap-2">
                          <Heart className="h-4 w-4 text-red-500" />
                          Favoritos
                        </span>
                        <span className="font-semibold">{favoritesCount}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="flex items-center gap-2">
                          <Eye className="h-4 w-4 text-blue-500" />
                          Propiedades vistas
                        </span>
                        <span className="font-semibold">47</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-green-500" />
                          Búsquedas guardadas
                        </span>
                        <span className="font-semibold">{savedSearches.length}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Tab: Favoritos */}
            <TabsContent value="favorites" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Propiedades Favoritas</span>
                    <Badge variant="secondary">{favoritesCount} propiedades</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {favorites.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No tienes favoritos aún</h3>
                      <p className="text-muted-foreground mb-4">
                        Explora propiedades y guarda las que más te gusten
                      </p>
                      <Link to="/properties">
                        <Button>Explorar Propiedades</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favorites.map((property) => (
                        <div key={property.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline">
                                {property.status === 'sale' ? 'Venta' : 'Alquiler'}
                              </Badge>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-500 hover:bg-red-50"
                                onClick={() => removeFavorite(property.id)}
                                title="Eliminar de favoritos"
                              >
                                <Heart className="h-4 w-4 fill-current" />
                              </Button>
                            </div>
                            <h3 className="font-semibold mb-1">{property.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {property.location.address}, {property.location.city}
                            </p>
                            <p className="font-bold text-primary mb-3">
                              {new Intl.NumberFormat('es-ES', {
                                style: 'currency',
                                currency: property.currency,
                                maximumFractionDigits: 0,
                              }).format(property.price)}
                              {property.status === 'rent' && '/mes'}
                            </p>
                            <div className="flex gap-2">
                              <Link to={`/property/${property.id}`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full">
                                  Ver Detalles
                                </Button>
                              </Link>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => removeFavorite(property.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab: Mis Propiedades */}
            <TabsContent value="properties" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Mis Propiedades</span>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary">{userProperties.length} propiedades</Badge>
                      <Link to="/publish">
                        <Button size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Nueva Propiedad
                        </Button>
                      </Link>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {userProperties.length === 0 ? (
                    <div className="text-center py-12">
                      <Home className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No tienes propiedades publicadas</h3>
                      <p className="text-muted-foreground mb-4">
                        Publica tu primera propiedad y comienza a recibir interesados
                      </p>
                      <Link to="/publish">
                        <Button>Publicar Propiedad</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {userProperties.map((property) => (
                        <div key={property.id} className="border rounded-lg overflow-hidden">
                          <div className="md:flex">
                            <img
                              src={property.image}
                              alt={property.title}
                              className="w-full md:w-64 h-48 object-cover"
                            />
                            <div className="flex-1 p-6">
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge variant="outline">{property.status}</Badge>
                                    <Badge
                                      variant={property.views > 100 ? "default" : "secondary"}
                                    >
                                      {property.views} vistas
                                    </Badge>
                                  </div>
                                  <h3 className="text-xl font-semibold mb-1">{property.title}</h3>
                                  <p className="text-muted-foreground mb-2 flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {property.location}
                                  </p>
                                  <p className="text-2xl font-bold text-primary mb-2">{property.price}</p>
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" size="sm">
                                    <Edit3 className="h-4 w-4 mr-2" />
                                    Editar
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => deleteProperty(property.id)}
                                    className="text-red-600 hover:text-red-700"
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                  <div className="text-2xl font-bold text-primary">{property.views}</div>
                                  <div className="text-sm text-muted-foreground">Visualizaciones</div>
                                </div>
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                  <div className="text-2xl font-bold text-green-600">{property.inquiries}</div>
                                  <div className="text-sm text-muted-foreground">Consultas</div>
                                </div>
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                  <div className="text-sm font-semibold">{property.published}</div>
                                  <div className="text-sm text-muted-foreground">Publicado</div>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Link to={`/property/${property.id}`} className="flex-1">
                                  <Button variant="outline" className="w-full">
                                    <Eye className="h-4 w-4 mr-2" />
                                    Ver Publicación
                                  </Button>
                                </Link>
                                <Button variant="outline">
                                  <Edit3 className="h-4 w-4 mr-2" />
                                  Editar
                                </Button>
                                <Button variant="outline">
                                  <Star className="h-4 w-4 mr-2" />
                                  Destacar
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab: Búsquedas guardadas */}
            <TabsContent value="searches" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Búsquedas Guardadas</span>
                    <Badge variant="secondary">{savedSearches.length} búsquedas</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {savedSearches.length === 0 ? (
                    <div className="text-center py-12">
                      <Bell className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">No tienes búsquedas guardadas</h3>
                      <p className="text-muted-foreground mb-4">
                        Guarda tus búsquedas favoritas para recibir notificaciones de nuevas propiedades
                      </p>
                      <Link to="/properties">
                        <Button>Explorar Propiedades</Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {savedSearches.map((search) => (
                        <div key={search.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold">{search.name}</h3>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Edit3 className="h-4 w-4 mr-2" />
                                Editar
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => removeSearch(search.id)}
                              >
                                <X className="h-4 w-4 mr-2" />
                                Eliminar
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{search.criteria}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm">
                              <span className="text-green-600 font-medium">
                                {search.results} resultados encontrados
                              </span>
                              <span className="text-muted-foreground">{search.lastUpdate}</span>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              Ver Resultados
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tab: Configuración */}
            <TabsContent value="settings" className="mt-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notificaciones</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          <span>Notificaciones por email</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Recibe alertas de nuevas propiedades por email
                        </p>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, email: checked }))
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          <span>Notificaciones SMS</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Recibe alertas importantes por SMS
                        </p>
                      </div>
                      <Switch
                        checked={notifications.sms}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, sms: checked }))
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Bell className="h-4 w-4" />
                          <span>Notificaciones push</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Recibe notificaciones en el navegador
                        </p>
                      </div>
                      <Switch
                        checked={notifications.push}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, push: checked }))
                        }
                      />
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          <span>Ofertas y promociones</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Recibe ofertas especiales y promociones
                        </p>
                      </div>
                      <Switch
                        checked={notifications.marketing}
                        onCheckedChange={(checked) => 
                          setNotifications(prev => ({ ...prev, marketing: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Privacidad y Seguridad</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      Cambiar contraseña
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      Descargar mis datos
                    </Button>
                    <Button variant="destructive" className="w-full justify-start">
                      Eliminar cuenta
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
