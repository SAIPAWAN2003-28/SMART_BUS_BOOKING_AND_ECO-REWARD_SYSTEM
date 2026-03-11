from django.urls import path
from . import views

urlpatterns = [
    path('buses', views.get_buses, name='get_buses'),
    path('bus/<int:bus_id>', views.get_bus, name='get_bus'),
    path('seats/<int:bus_id>', views.get_seats, name='get_seats'),
    path('book', views.book_bus, name='book_bus'),
    path('mybookings', views.my_bookings, name='my_bookings'),
    path('admin/bookings', views.admin_bookings, name='admin_bookings'),
    path('admin/buses', views.admin_buses, name='admin_buses'),
    path('admin/buses/<int:bus_id>', views.admin_bus_detail, name='admin_bus_detail'),
    path('bookings/<int:booking_id>', views.booking_detail, name='booking_detail'),
    path('search-filters', views.get_search_filters, name='search_filters'),
]
