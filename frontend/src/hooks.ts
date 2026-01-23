import axios from 'axios';
import { useState, useEffect } from 'react';
import { WorkoutType } from './types';

export function useWorkoutTypes(): WorkoutType[] {
    const [workoutTypes, setWorkoutTypes] = useState([]);
      useEffect(() => {
        const fetchWorkoutTypes = async () => {
          try {
            const response = await axios.get('http://localhost:8000/api/workout-types/');
            setWorkoutTypes(response.data);
          } catch (error) {
            console.error('Error fetching workout types:', error);
          }
        };
        fetchWorkoutTypes();
      }, []);

    return workoutTypes;
}