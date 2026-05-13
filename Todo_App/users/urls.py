from django.urls import path
from . import views

from rest_framework_simplejwt.views import (

    TokenObtainPairView,
    TokenRefreshView,

)

urlpatterns = [

    path('', views.login_view, name='login'),

    path('register/', views.register_view),
    path('logout/', views.logout_view, name='logout'),
    path('api/token/', TokenObtainPairView.as_view()),

    path('api/token/refresh/', TokenRefreshView.as_view()),
   

]