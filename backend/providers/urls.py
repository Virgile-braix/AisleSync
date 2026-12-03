from django.urls import path
from .views import CategoryList, ProviderList, ProviderDetail, ProviderApply, MyProviderProfile

urlpatterns = [
    path('categories/', CategoryList.as_view()),
    path('providers/', ProviderList.as_view()),
    path('providers/apply/', ProviderApply.as_view()),
    path('providers/me/', MyProviderProfile.as_view()),
    path('providers/<int:pk>/', ProviderDetail.as_view()),
]
