import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WorkoutForm from './components/WorkoutForm';
import WorkoutTable from './components/WorkoutTable';
import { Workout } from './types';
import './App.css';
import { BasicFormInput } from './components';

const App: React.FC = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState<Workout[]>([]);
  const [filterType, setFilterType] = useState('');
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
      filtered = filtered.filter(w => w.exercise_type.toLowerCase().includes(filterType.toLowerCase()));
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
        <input className="input" value={filterType} onChange={e => setFilterType(e.target.value)} placeholder="Filter by exercise type" />
        <input className="input" value={filterDate} onChange={e => setFilterDate(e.target.value)} type="date" />
      </section>
      <WorkoutTable workouts={filteredWorkouts} />
    </div>
  );
};

export default App;
