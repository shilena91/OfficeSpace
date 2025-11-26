// Custom Hook - Similar to ViewModel in MVVM
// Encapsulates business logic and state management
import { useState, useEffect, useMemo } from 'react';
import { Space, SpaceType } from '../models/Space';
import { fetchSpaces } from '../data/mockSpaces';

export const useSpaces = () => {
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<SpaceType>(SpaceType.ALL);

  // Load spaces (similar to viewDidLoad in iOS)
  useEffect(() => {
    loadSpaces();
  }, []);

  const loadSpaces = async () => {
    setLoading(true);
    try {
      const data = await fetchSpaces();
      setSpaces(data);
    } catch (error) {
      console.error('Failed to load spaces:', error);
    } finally {
      setLoading(false);
    }
  };

  // Computed property (similar to computed var in Swift)
  const filteredSpaces = useMemo(() => {
    return spaces.filter(space => {
      // Filter by type
      let matchesFilter = true;
      if (selectedFilter === SpaceType.AVAILABLE) {
        matchesFilter = space.availableNow;
      } else if (selectedFilter !== SpaceType.ALL) {
        matchesFilter = space.type.includes(selectedFilter);
      }
      
      // Filter by search query
      const matchesSearch = searchQuery === '' || 
        space.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        space.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        space.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        space.amenities.some(amenity => 
          amenity.toLowerCase().includes(searchQuery.toLowerCase())
        );
      
      return matchesFilter && matchesSearch;
    });
  }, [spaces, searchQuery, selectedFilter]);

  return {
    spaces,
    filteredSpaces,
    loading,
    searchQuery,
    selectedFilter,
    setSearchQuery,
    setSelectedFilter,
    refresh: loadSpaces,
  };
};
