from django.db import models


class WorkoutType(models.Model):
    name = models.CharField(max_length=100, unique=True)
    has_reps = models.BooleanField(default=False)
    has_sets = models.BooleanField(default=False)
    has_resistance = models.BooleanField(default=False)

    def __str__(self):
        return self.name


class Workout(models.Model):
    exercise_type = models.ForeignKey(WorkoutType, on_delete=models.CASCADE)
    duration = models.PositiveIntegerField(help_text="Duration in minutes")
    reps = models.PositiveIntegerField(null=True)
    sets = models.PositiveIntegerField(null=True)
    resistance = models.DecimalField(
        max_digits=6,
        decimal_places=2,
        blank=True,
        null=True,
        help_text="Resistance lbs",
    )
    notes = models.TextField(blank=True)
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.exercise_type} on {self.date}"
