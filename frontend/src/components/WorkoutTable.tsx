import React from 'react';
import { Workout, WorkoutType } from '../types';
import { WorkoutNotes } from './WorkoutNotes';

interface WorkoutTableProps {
  workouts: Workout[];
  workoutTypes: WorkoutType[];
}

const WorkoutTableHeadCell = ({
  children,
  ...props
}: {
  children: React.ReactNode;
  props?: React.ThHTMLAttributes<HTMLTableCellElement>;
}) => (
  <th className="text-left p-1" {...props}>
    {children}
  </th>
);

const WorkoutTableCell = ({
  children,
  ...props
}: {
  children: React.ReactNode;
  props?: React.TdHTMLAttributes<HTMLTableCellElement>;
}) => (
  <td className="text-left p-1" {...props}>
    {children}
  </td>
);

const WorkoutTable: React.FC<WorkoutTableProps> = ({
  workouts,
  workoutTypes,
}) => {
  return (
    <table
      className="
        w-full
      "
    >
      <thead
        className="
          font-bold
          bg-blue-900
          text-white
          dark:bg-blue-200
          dark:text-gray-900
        "
      >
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
        {workouts.map((workout, index) => (
          <tr
            key={workout.id}
            className={
              index % 2 === 0
                ? 'bg-gray-100 dark:bg-gray-900'
                : 'bg-gray-200 dark:bg-gray-800'
            }
          >
            <WorkoutTableCell>
              {workoutTypes.find(
                (type: WorkoutType) => type.id === workout.exercise_type
              )?.name || '-'}
            </WorkoutTableCell>
            <WorkoutTableCell>{workout.duration}</WorkoutTableCell>
            <WorkoutTableCell>{workout.reps || '-'}</WorkoutTableCell>
            <WorkoutTableCell>{workout.sets || '-'}</WorkoutTableCell>
            <WorkoutTableCell>{workout.resistance || '-'}</WorkoutTableCell>
            <WorkoutTableCell>
              <WorkoutNotes notes={workout.notes} />
            </WorkoutTableCell>
            <WorkoutTableCell>
              {new Date(workout.date).toLocaleDateString()}
            </WorkoutTableCell>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WorkoutTable;
