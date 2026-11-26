export type TripStatus = "upcoming" | "ongoing" | "completed" | "wishlist";

export interface Trip {
  id: string;
  name: string;
  destination: string;
  country: string;
  image: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  spent?: number;
  status: TripStatus;
  itinerary?: string;
  accommodation?: string;
  transportation?: string;
  documents?: string[];
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: "Accommodation" | "Food" | "Transportation" | "Shopping" | "Activities" | "Other";
  date: string;
  paymentMethod: string;
  description?: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  budget: number;
  bestTime: string;
  category: string;
  description?: string;
  attractions?: string[];
  restaurants?: string[];
  tips?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  gender?: "male" | "female";
  avatar: string;
  totalTrips: number;
  placesVisited: number;
  countriesExplored: number;
  completedTrips: number;
  preferences: {
    favoriteDestinations: string[];
    travelType: string;
    budgetPreference: string;
    transportation: string;
    accommodation: string;
  };
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface PackingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
