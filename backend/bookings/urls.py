from django.urls import path
from .views import BookingListCreate, BookingAction

urlpatterns = [
    path('', BookingListCreate.as_view()),
    path('<int:pk>/accept/', BookingAction.as_view(action='accept')),
    path('<int:pk>/decline/', BookingAction.as_view(action='decline')),
    path('<int:pk>/complete/', BookingAction.as_view(action='complete')),
    path('<int:pk>/cancel/', BookingAction.as_view(action='cancel')),
]
