export interface Workout {
  id: number;
  exercise_type: string;
  duration: number;
  reps: number;
  sets: number;
  resistance: number | null;
  notes: string;
  date: string;
}