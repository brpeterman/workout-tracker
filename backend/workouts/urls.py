from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WorkoutTypeViewSet, WorkoutViewSet

router = DefaultRouter()
router.register(r"workouts", WorkoutViewSet)
router.register(r"workout-types", WorkoutTypeViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
