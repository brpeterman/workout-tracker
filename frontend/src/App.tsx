import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WorkoutForm from './components/WorkoutForm';
import WorkoutTable from './components/WorkoutTable';
import { Workout, WorkoutType } from './types';
import './App.css';

const App: React.FC = () => {
  const [workoutTypes, setWorkoutTypes] = useState<WorkoutType[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [filterType, setFilterType] = useState<number | undefined>(undefined);
  const [filterDate, setFilterDate] = useState('');
  const [workoutPage, setWorkoutPage] = useState(1);

  const fetchWorkouts = async () => {
    try {
      const requestParams = { page: workoutPage };
      if (filterType) {
        Object.assign(requestParams, { exercise_type: filterType });
      }
      if (filterDate) {
        Object.assign(requestParams, { date: filterDate });
      }
      const response = await axios.get(`http://localhost:8000/api/workouts/`, {
        params: requestParams,
      });
      setWorkouts(response.data.results);
      setHasNextPage(response.data.next !== null);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, [workoutPage, filterType, filterDate]);

  const fetchWorkoutTypes = async () => {
    try {
      const response = await axios.get(
        'http://localhost:8000/api/workout-types/'
      );
      setWorkoutTypes(response.data);
    } catch (error) {
      console.error('Error fetching workout types:', error);
    }
  };

  useEffect(() => {
    fetchWorkoutTypes();
  }, []);

  const handleAdd = (newWorkout: Workout) => {
    setWorkouts([newWorkout, ...workouts]);
  };

  return (
    <div
      className="
      min-h-screen
      p-6
      bg-gray-100
      dark:bg-gray-900
      text-gray-900
      dark:text-gray-100
    "
    >
      <h1
        className="
        text-xl
        font-bold
      "
      >
        Workout Tracker
      </h1>
      <WorkoutForm onAdd={handleAdd} workoutTypes={workoutTypes} />
      <section className="mt-2">
        <h2 className="text-lg font-bold">History</h2>
        <select
          className="input"
          value={filterType}
          onChange={(e) =>
            setFilterType(e.target.value ? parseInt(e.target.value) : undefined)
          }
        >
          <option value="">All Exercise Types</option>
          {workoutTypes
            .toSorted((a, b) => a.name.localeCompare(b.name))
            .map((type: WorkoutType) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
        </select>
        <input
          className="input"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          type="date"
        />
        <WorkoutTable workouts={workouts} workoutTypes={workoutTypes} />
        <div className="mt-2 flex justify-between">
          <button
            className="button"
            onClick={() => setWorkoutPage(Math.max(workoutPage - 1, 1))}
            disabled={workoutPage === 1}
          >
            Previous
          </button>
          <span>Page {workoutPage}</span>
          <button
            className="button"
            onClick={() => setWorkoutPage(workoutPage + 1)}
            disabled={!hasNextPage}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
};

export default App;
