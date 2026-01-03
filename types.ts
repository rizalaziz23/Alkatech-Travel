export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  days: number;
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  inclusions: string[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  category: 'Beach' | 'City' | 'Mountain' | 'Cultural' | 'Nature';
  description: string;
  price: number;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  avatar: string;
  rating: number;
}

export interface BookingDetails {
  destination: string;
  checkInDate: string;
  days: number;
  travelers: number;
  name: string;
  email: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface GeneratedItinerary {
  destination: string;
  description: string;
  itinerary: ItineraryDay[];
}
