// Booking ViewModel - Handles booking logic
import { useState } from 'react';
import { Alert } from 'react-native';
import { Space } from '../models/Space';
import { bookSpace } from '../data/mockSpaces';

export const useBooking = () => {
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBooking = async (space: Space, onComplete?: () => void) => {
    setIsBooking(true);
    setBookingSuccess(true);

    try {
      await bookSpace(space.id);
      
      setTimeout(() => {
        setIsBooking(false);
        setBookingSuccess(false);
        onComplete?.();
        Alert.alert('Success', 'Booking sent to Spacehub system!');
      }, 1500);
    } catch (error) {
      setIsBooking(false);
      setBookingSuccess(false);
      Alert.alert('Error', 'Failed to book space. Please try again.');
    }
  };

  const resetBooking = () => {
    setIsBooking(false);
    setBookingSuccess(false);
  };

  return {
    isBooking,
    bookingSuccess,
    handleBooking,
    resetBooking,
  };
};
