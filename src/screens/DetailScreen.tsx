// Detail Screen - View Layer
import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Space } from '../models/Space';
import { useBooking } from '../hooks/useBooking';
import { Button } from '../components/Button';
import { FeatureChip } from '../components/FeatureChip';

interface DetailScreenProps {
  space: Space;
  onBack: () => void;
}

export const DetailScreen: React.FC<DetailScreenProps> = ({ space, onBack }) => {
  // ViewModel for booking logic
  const { bookingSuccess, handleBooking } = useBooking();

  const onBook = () => {
    handleBooking(space, onBack);
  };

  if (bookingSuccess) {
    return (
      <View style={styles.centerContainer}>
        <View style={styles.successIcon}>
          <Text style={styles.successEmoji}>✅</Text>
        </View>
        <Text style={styles.successTitle}>Booking Confirmed!</Text>
        <Text style={styles.successText}>
          You have successfully booked {space.name}.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Hero Image with Back Button */}
      <View style={styles.heroContainer}>
        <Image source={{ uri: space.image }} style={styles.heroImage} />
        <SafeAreaView style={styles.heroSafeArea}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backIcon}>⬅️</Text>
          </TouchableOpacity>
        </SafeAreaView>
        <View style={styles.heroGradient} />
      </View>

      <ScrollView style={styles.detailContent}>
        <Text style={styles.typeLabel}>{space.type}</Text>
        <Text style={styles.detailTitle}>{space.name}</Text>
        
        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>
            Leppävaara, Espoo • 2.5km away
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Amenities</Text>
        <View style={styles.grid}>
          {space.amenities.map((amenity, idx) => (
            <View key={idx} style={styles.gridItem}>
              <FeatureChip label={amenity} />
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{space.description}</Text>
        <View style={styles.spacer} /> 
      </ScrollView>

      {/* Footer */}
      <SafeAreaView style={styles.footer}>
        <View style={styles.footerContent}>
          <View>
            <Text style={styles.priceLabel}>Total Price</Text>
            <Text style={styles.footerPrice}>€{space.price}</Text>
          </View>
          <View style={styles.buttonContainer}>
            <Button 
              title="Book Space" 
              onPress={onBook} 
              iconEmoji="📅" 
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  heroContainer: {
    height: 300,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroSafeArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
  },
  backButton: {
    marginLeft: 24,
    marginTop: 12,
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  backIcon: {
    fontSize: 24,
    color: '#1F2937',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 60,
  },
  detailContent: {
    flex: 1,
    marginTop: -24,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  typeLabel: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  locationText: {
    color: '#6B7280',
    fontSize: 14,
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  gridItem: {
    width: '50%',
    paddingRight: 8,
    marginBottom: 8,
  },
  description: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 24,
    marginBottom: 24,
  },
  spacer: {
    height: 100,
  },
  footer: {
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerContent: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  footerPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  buttonContainer: {
    width: 160,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFF',
  },
  successIcon: {
    backgroundColor: '#DCFCE7',
    padding: 16,
    borderRadius: 50,
    marginBottom: 16,
  },
  successEmoji: {
    fontSize: 48,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  successText: {
    color: '#6B7280',
    textAlign: 'center',
  },
});
