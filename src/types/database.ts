export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface BirthData {
  id: string;
  user_id: string;
  name: string;
  birth_date: string; // ISO date string
  birth_time: string | null; // HH:MM format
  birth_time_unknown: boolean;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}

export interface ChartData {
  id: string;
  birth_data_id: string;
  chart_type: "natal" | "draconic" | "progressed";
  calculated_at: string;
  sun_sign: string;
  moon_sign: string;
  rising_sign: string;
  planets: PlanetPosition[];
  houses: HousePosition[];
  aspects: Aspect[];
}

export interface PlanetPosition {
  planet: string;
  sign: string;
  degree: number;
  minute: number;
  house: number;
  retrograde: boolean;
}

export interface HousePosition {
  house: number;
  sign: string;
  degree: number;
  minute: number;
}

export interface Aspect {
  planet1: string;
  planet2: string;
  aspect_type: string;
  orb: number;
  applying: boolean;
}

