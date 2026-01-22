from django.db import models

class Workout(models.Model):
    exercise_type = models.CharField(max_length=100)
    duration = models.PositiveIntegerField(help_text="Duration in minutes")
    reps = models.PositiveIntegerField()
    sets = models.PositiveIntegerField()
    resistance = models.DecimalField(max_digits=6, decimal_places=2, blank=True, null=True, help_text="Resistance lbs")
    notes = models.TextField(blank=True)
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.exercise_type} on {self.date}"
