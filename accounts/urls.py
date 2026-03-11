from django.urls import path
from . import views

urlpatterns = [
    path('register', views.register, name='register'),
    path('login', views.login, name='login'),
    path('me', views.get_me, name='get_me'),
    path('admin/users', views.get_all_users, name='get_all_users'),
]
