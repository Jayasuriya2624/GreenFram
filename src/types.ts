export type CropCategory = 'Food Grains' | 'Pulses' | 'Oil Seeds' | 'Cash Crops' | 'Plantation' | 'Fruits' | 'Spices';

export interface CropTemplate {
  id: string;
  name: string;
  category: CropCategory;
  season: string;
  duration: string; // e.g., "120 Days", "12-14 Months"
  durationDays: number; // for calculations
  bestStates: string[];
  needs: string;
  waterRequirement: string;
  waterPerSqFt: string;
  imageUrl: string;
  lifecycle: {
    stage: string;
    interval: string;
    waterPerSqFt: string;
    description?: string;
  }[];
  farmingSteps: {
    day: number;
    title: string;
    type: Task['type'];
    description?: string;
  }[];
}

export interface Task {
  id: string;
  title: string;
  date: string; // ISO string
  status: 'pending' | 'completed' | 'missed';
  description: string;
  type: 'irrigation' | 'fertilizer' | 'weeding' | 'harvest' | 'planting' | 'general';
  dayOffset: number;
  waterAmount?: string; // e.g., "1.2 L"
}

export interface PlantedCrop {
  id: string;
  templateId: string;
  name: string;
  category: CropCategory;
  landArea: number; // in sq.ft
  plantingDate: string; // ISO string
  expectedHarvestDate: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  status: 'growing' | 'harvested' | 'failed';
  tasks: Task[];
  imageUrl: string;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  status: 'completed' | 'active' | 'upcoming';
  description?: string;
  priority?: boolean;
}

export interface HistoryItem {
  id: string;
  title: string;
  date: string;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  locationName?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'weather' | 'task' | 'system';
  timestamp: string; // ISO string
  read: boolean;
}
