export enum Role {
  Student = 'student',
  Admin = 'admin',
}

export interface User {
  id: number;
  username: string;
  password?: string; // Should not be exposed on the frontend in a real app
  role: Role;
}

export interface Resource {
  id: number;
  name: string;
  type: string;
  location: string;
  capacity: number;
  isAvailable: boolean;
}

export interface Booking {
  id: number;
  userId: number;
  resourceId: number;
  title: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'cancelled';
  user?: User; // Optional, for joining data
  resource?: Resource; // Optional, for joining data
}

export interface AnalyticsData {
  resourceUtilization: { name: string; bookings: number }[];
  peakBookingHours: { hour: string; bookings: number }[];
}