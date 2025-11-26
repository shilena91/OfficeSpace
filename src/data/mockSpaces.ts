// Data Layer - Similar to Repository pattern in iOS
import { Space } from '../models/Space';

export const MOCK_SPACES: Space[] = [
  {
    id: '1',
    name: 'Panorama Tower - Focus Pod',
    type: 'Private Office',
    capacity: 1,
    price: 25,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
    amenities: ['High-speed Wifi', 'Soundproof', 'Monitor'],
    description: 'A quiet, soundproof pod located on the 12th floor with a view of Leppävaara. Perfect for deep work or confidential calls.',
    availableNow: true,
  },
  {
    id: '2',
    name: 'Espoo Hub - Team Room',
    type: 'Meeting Room',
    capacity: 6,
    price: 60,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    amenities: ['Whiteboard', 'Video Conf', 'Coffee Machine', 'Wifi'],
    description: 'Modern meeting space equipped with Steerpath indoor positioning for easy finding. Great for team sprints.',
    availableNow: false,
  },
  {
    id: '3',
    name: 'Creative Corner',
    type: 'Open Space',
    capacity: 4,
    price: 35,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800',
    amenities: ['Natural Light', 'Lounge Area', 'Wifi'],
    description: 'Open collaborative area with soft seating and plenty of natural light.',
    availableNow: true,
  }
];

// Repository-like functions
export const fetchSpaces = async (): Promise<Space[]> => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_SPACES), 100);
  });
};

export const bookSpace = async (spaceId: string): Promise<boolean> => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(true), 1000);
  });
};
