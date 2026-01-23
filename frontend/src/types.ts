export interface Workout {
  id: number;
  exercise_type: number;
  duration: number;
  reps: number | null;
  sets: number | null;
  resistance: number | null;
  notes: string;
  date: string;
}

export interface WorkoutType {
  id: number;
  name: string;
  has_reps: boolean;
  has_sets: boolean;
  has_resistance: boolean;
}
