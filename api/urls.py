from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from . import views

urlpatterns = [
    path('data/', views.data),                      # test koneksi
    path('register/', views.register),              # POST - register
    path('login/', TokenObtainPairView.as_view()),  # POST - login → dapat access + refresh token
    path('token/refresh/', TokenRefreshView.as_view()),  # POST - refresh token
    path('profile/', views.profile),                # GET - info user login (butuh token)
    path('users/', views.all_users),     
    path('kost/', views.list_kost),
           # GET - semua user (hanya admin)
]
