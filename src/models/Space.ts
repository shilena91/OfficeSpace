// Model - Similar to Swift structs/models
export interface Space {
  id: string;
  name: string;
  type: string;
  capacity: number;
  price: number;
  rating: number;
  image: string;
  amenities: string[];
  description: string;
  availableNow: boolean;
}

export enum SpaceType {
  ALL = 'All',
  PRIVATE = 'Private',
  MEETING = 'Meeting',
  OPEN = 'Open',
  AVAILABLE = 'Available',
}
