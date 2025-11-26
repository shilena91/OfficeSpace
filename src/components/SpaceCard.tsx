// Space Card Component
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Space } from '../models/Space';

interface SpaceCardProps {
  space: Space;
  onPress: () => void;
}

export const SpaceCard: React.FC<SpaceCardProps> = ({ space, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      activeOpacity={0.9}
      style={styles.card}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: space.image }} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Text style={styles.starIcon}>⭐</Text>
          <Text style={styles.ratingText}>{space.rating}</Text>
        </View>
      </View>
      
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>{space.name}</Text>
          <Text style={styles.price}>
            €{space.price}
            <Text style={styles.perHour}>/h</Text>
          </Text>
        </View>
        
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>Panorama Tower, 12th Fl</Text>
        </View>
        
        <View style={styles.amenityRow}>
          {space.amenities.slice(0, 2).map((amenity, index) => (
            <View key={index} style={styles.miniChip}>
              <Text style={styles.miniChipText}>{amenity}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 160,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
    color: '#111827',
  },
  content: {
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  perHour: {
    fontSize: 12,
    fontWeight: 'normal',
    color: '#9CA3AF',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  amenityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  miniChip: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  miniChipText: {
    fontSize: 10,
    color: '#6B7280',
  },
});
