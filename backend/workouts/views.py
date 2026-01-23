from rest_framework import viewsets
from .models import Workout, WorkoutType
from .serializers import WorkoutSerializer, WorkoutTypeSerializer


class WorkoutViewSet(viewsets.ModelViewSet):
    queryset = Workout.objects.all().order_by("-date")
    serializer_class = WorkoutSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        workout_type = self.request.query_params.get("exercise_type")
        date = self.request.query_params.get("date")

        if workout_type is not None:
            queryset = queryset.filter(exercise_type=workout_type)
        if date is not None:
            queryset = queryset.filter(date=date)

        return queryset


class WorkoutTypeViewSet(viewsets.ModelViewSet):
    pagination_class = None
    queryset = WorkoutType.objects.all()
    serializer_class = WorkoutTypeSerializer
