from rest_framework import viewsets
from .models import Workout, WorkoutType
from .serializers import WorkoutSerializer, WorkoutTypeSerializer

class WorkoutViewSet(viewsets.ModelViewSet):
    queryset = Workout.objects.all().order_by('-date')
    serializer_class = WorkoutSerializer

class WorkoutTypeViewSet(viewsets.ModelViewSet):
    pagination_class = None
    queryset = WorkoutType.objects.all()
    serializer_class = WorkoutTypeSerializer
