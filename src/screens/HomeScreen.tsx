// Home Screen - View Layer
import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Space } from '../models/Space';
import { useSpaces } from '../hooks/useSpaces';
import { SearchHeader } from '../components/SearchHeader';
import { SpaceCard } from '../components/SpaceCard';

interface HomeScreenProps {
  onNavigate: (space: Space) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  // ViewModel - Business logic is encapsulated in the hook
  const {
    filteredSpaces,
    searchQuery,
    selectedFilter,
    setSearchQuery,
    setSelectedFilter,
  } = useSpaces();

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <SearchHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
        />
      </View>
      <FlatList
        data={filteredSpaces}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <SpaceCard 
            space={item} 
            onPress={() => onNavigate(item)} 
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  headerWrapper: {
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 24,
    paddingBottom: 100,
  },
});
