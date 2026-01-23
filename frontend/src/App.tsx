import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WorkoutForm from './components/WorkoutForm';
import WorkoutTable from './components/WorkoutTable';
import { Workout, WorkoutType } from './types';
import './App.css';
import { useWorkoutTypes } from './hooks';

const App: React.FC = () => {
  const workoutTypes = useWorkoutTypes();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState<Workout[]>([]);
  const [filterType, setFilterType] = useState<number | undefined>(undefined);
  const [filterDate, setFilterDate] = useState('');

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/workouts/');
      setWorkouts(response.data);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };

  useEffect(() => {
    let filtered = workouts;
    if (filterType) {
      filtered = filtered.filter(w => w.exercise_type === filterType);
    }
    if (filterDate) {
      filtered = filtered.filter(w => w.date.startsWith(filterDate));
    }
    setFilteredWorkouts(filtered);
  }, [workouts, filterType, filterDate]);

  const handleAdd = (newWorkout: Workout) => {
    setWorkouts([newWorkout, ...workouts]);
  };

  return (
    <div className="
      min-h-screen
      p-6
      bg-gray-100
      dark:bg-gray-900
      text-gray-900
      dark:text-gray-100
    ">
      <h1 className="
        text-xl
        font-bold
      ">Workout Tracker</h1>
      <WorkoutForm onAdd={handleAdd} />
      <section>
        <select className="input bg-gray-50 dark:bg-gray-900" value={filterType} onChange={e => setFilterType(e.target.value ? parseInt(e.target.value) : undefined)}>
          <option value="">All Exercise Types</option>
          {workoutTypes.toSorted((a, b) => a.name.localeCompare(b.name)).map((type: WorkoutType) => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>
        <input className="input" value={filterDate} onChange={e => setFilterDate(e.target.value)} type="date" />
      </section>
      <WorkoutTable workouts={filteredWorkouts} />
    </div>
  );
};

export default App;
