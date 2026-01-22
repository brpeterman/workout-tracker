export const WorkoutNotes = ({ notes }: { notes: string }) => {
  if (!notes) {
    return null;
  }
  return (
    <img title={notes} alt={notes} />
  );
};
