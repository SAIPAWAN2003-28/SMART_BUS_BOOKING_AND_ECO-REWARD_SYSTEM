from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('api/', include('accounts.urls')),
    path('api/', include('booking.urls')),
    path('api/', include('issues.urls')),
    path('api/', include('rewards.urls')),
    path('api/', include('analytics.urls')),
    path('api/', include('chatbot.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
