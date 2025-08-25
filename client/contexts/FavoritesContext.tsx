import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Property } from "@shared/api";
import { toast } from "@/hooks/use-toast";

interface FavoritesContextType {
  favorites: Property[];
  isFavorite: (propertyId: string) => boolean;
  addToFavorites: (property: Property) => void;
  removeFromFavorites: (propertyId: string) => void;
  toggleFavorite: (property: Property) => void;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

interface FavoritesProviderProps {
  children: ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<Property[]>([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('property_favorites');
    if (savedFavorites) {
      try {
        const parsedFavorites = JSON.parse(savedFavorites);
        setFavorites(parsedFavorites);
      } catch (error) {
        console.error('Error loading favorites from localStorage:', error);
      }
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('property_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = (propertyId: string): boolean => {
    return favorites.some(property => property.id === propertyId);
  };

  const addToFavorites = (property: Property) => {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === property.id)) {
        return prev; // Already exists
      }
      toast({
        title: "✨ Agregado a favoritos",
        description: `${property.title} se ha agregado a tus propiedades favoritas.`,
      });
      return [...prev, property];
    });
  };

  const removeFromFavorites = (propertyId: string) => {
    const property = favorites.find(fav => fav.id === propertyId);
    setFavorites(prev => prev.filter(property => property.id !== propertyId));

    if (property) {
      toast({
        title: "💔 Eliminado de favoritos",
        description: `${property.title} se ha eliminado de tus propiedades favoritas.`,
        variant: "destructive",
      });
    }
  };

  const toggleFavorite = (property: Property) => {
    if (isFavorite(property.id)) {
      removeFromFavorites(property.id);
    } else {
      addToFavorites(property);
    }
  };

  const value: FavoritesContextType = {
    favorites,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    favoritesCount: favorites.length
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
