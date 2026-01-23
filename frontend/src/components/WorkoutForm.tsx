import React, { useState } from 'react';
import axios from 'axios';
import { Workout, WorkoutType } from '../types';

interface WorkoutFormProps {
  onAdd: (workout: Workout) => void;
  workoutTypes: WorkoutType[];
}

const WorkoutForm: React.FC<WorkoutFormProps> = ({ onAdd, workoutTypes }) => {
  const [selectedWorkoutType, setSelectedWorkoutType] =
    useState<WorkoutType | null>(null);
  const [formData, setFormData] = useState({
    exercise_type: '',
    duration: '',
    reps: '',
    sets: '',
    resistance: '',
    notes: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWorkoutTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedWorkoutType(
      workoutTypes.find((type: WorkoutType) => type.name === e.target.value) ||
        null
    );
    handleChange(e);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/api/workouts/', {
        exercise_type: selectedWorkoutType?.id,
        duration: parseInt(formData.duration),
        reps: parseInt(formData.reps),
        sets: parseInt(formData.sets),
        resistance: formData.resistance
          ? parseFloat(formData.resistance)
          : null,
        notes: formData.notes,
      });
      onAdd(response.data);
      setFormData({
        exercise_type: '',
        duration: '',
        reps: '',
        sets: '',
        resistance: '',
        notes: '',
      });
    } catch (error) {
      console.error('Error adding workout:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <select
          className="input"
          name="exercise_type"
          value={formData.exercise_type}
          onChange={handleWorkoutTypeChange}
          required
        >
          <option value="" disabled>
            Select Exercise Type
          </option>
          {workoutTypes
            .toSorted((a: WorkoutType, b: WorkoutType) =>
              a.name.localeCompare(b.name)
            )
            .map((type: WorkoutType) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))}
        </select>
      </div>
      <div>
        <input
          className="input"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          placeholder="Duration (min)"
          type="number"
          required
        />
      </div>
      <div>
        <input
          className="input"
          name="reps"
          value={formData.reps}
          onChange={handleChange}
          placeholder="Reps"
          type="number"
          disabled={!selectedWorkoutType?.has_reps}
        />
      </div>
      <div>
        <input
          className="input"
          name="sets"
          value={formData.sets}
          onChange={handleChange}
          placeholder="Sets"
          type="number"
          disabled={!selectedWorkoutType?.has_sets}
        />
      </div>
      <div>
        <input
          className="input"
          name="resistance"
          value={formData.resistance}
          onChange={handleChange}
          placeholder="Resistance (lbs)"
          type="number"
          disabled={!selectedWorkoutType?.has_resistance}
        />
      </div>
      <div>
        <textarea
          className="input"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Notes"
        />
      </div>
      <button className="button" type="submit">
        Add Workout
      </button>
    </form>
  );
};

export default WorkoutForm;
