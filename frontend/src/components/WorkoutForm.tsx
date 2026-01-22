import React, { useState } from 'react';
import axios from 'axios';
import { Workout } from '../types';
import { BasicButton, BasicFormInput } from '../components';

interface WorkoutFormProps {
  onAdd: (workout: Workout) => void;
}

const WorkoutForm: React.FC<WorkoutFormProps> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    exercise_type: '',
    duration: '',
    reps: '',
    sets: '',
    resistance: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/api/workouts/', {
        exercise_type: formData.exercise_type,
        duration: parseInt(formData.duration),
        reps: parseInt(formData.reps),
        sets: parseInt(formData.sets),
        resistance: formData.resistance ? parseFloat(formData.resistance) : null,
        notes: formData.notes,
      });
      onAdd(response.data);
      setFormData({ exercise_type: '', duration: '', reps: '', sets: '', resistance: '', notes: '' });
    } catch (error) {
      console.error('Error adding workout:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input className="input" name="exercise_type" value={formData.exercise_type} onChange={handleChange} placeholder="Exercise Type" required />
      </div>
      <div>
        <input className="input" name="duration" value={formData.duration} onChange={handleChange} placeholder="Duration (min)" type="number" required />
      </div>
      <div>
        <input className="input" name="reps" value={formData.reps} onChange={handleChange} placeholder="Reps" type="number" required />
      </div>
      <div>
        <input className="input" name="sets" value={formData.sets} onChange={handleChange} placeholder="Sets" type="number" required />
      </div>
      <div>
        <input className="input" name="resistance" value={formData.resistance} onChange={handleChange} placeholder="Resistance (lbs)" type="number" />
      </div>
      <div>
        <textarea className="input" name="notes" value={formData.notes} onChange={handleChange} placeholder="Notes" />
      </div>
      <button className="button" type="submit">Add Workout</button>
    </form>
  );
};

export default WorkoutForm;