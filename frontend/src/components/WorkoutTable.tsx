import React from 'react';
import { Workout, WorkoutType } from '../types';
import { WorkoutNotes } from './WorkoutNotes';
import { useWorkoutTypes } from '../hooks';

interface WorkoutTableProps {
  workouts: Workout[];
}

const WorkoutTableHeadCell = ({ children, ...props }: { children: React.ReactNode }) => (
    <th className="text-left" {...props}>{children}</th>
);

const WorkoutTable: React.FC<WorkoutTableProps> = ({ workouts }) => {
  const workoutTypes = useWorkoutTypes();

  return (
    <table className="
        w-full
      ">
      <thead className="
          font-bold
          bg-blue-900
          text-white
          dark:bg-blue-200
          dark:text-gray-900
        ">
        <tr>
          <WorkoutTableHeadCell>Exercise Type</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Duration (min)</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Reps</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Sets</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Resistance (lbs)</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Notes</WorkoutTableHeadCell>
          <WorkoutTableHeadCell>Date</WorkoutTableHeadCell>
        </tr>
      </thead>
      <tbody>
        {workouts.map(workout => (
          <tr key={workout.id}>
            <td>{workoutTypes.find((type: WorkoutType) => type.id === workout.exercise_type)?.name || '-'}</td>
            <td>{workout.duration}</td>
            <td>{workout.reps || '-'}</td>
            <td>{workout.sets || '-'}</td>
            <td>{workout.resistance || '-'}</td>
            <td><WorkoutNotes notes={workout.notes} /></td>
            <td>{new Date(workout.date).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WorkoutTable;