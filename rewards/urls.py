from django.urls import path
from . import views

urlpatterns = [
    path('rewards', views.get_rewards, name='get_rewards'),
    path('rewards/coupons', views.get_coupons, name='get_coupons'),
    path('rewards/redeem', views.redeem_reward, name='redeem_reward'),
]
