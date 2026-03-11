from django.urls import path
from . import views

urlpatterns = [
    path('analytics', views.get_analytics, name='get_analytics'),
    path('admin/analytics', views.admin_analytics, name='admin_analytics'),
]
