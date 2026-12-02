from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .serializers import RegisterSerializer, UserSerializer,KostSerializer
from .models import Kost


# Test koneksi
@api_view(['GET'])
def data(request):
    return Response({"pesan": "hallo"})


# Register user baru
@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            "message": "Registrasi berhasil",
            "user": UserSerializer(user).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Info user yang sedang login
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    return Response(UserSerializer(request.user).data)


# Hanya admin yang bisa akses — list semua user
@api_view(['GET'])
@permission_classes([IsAdminUser])
def all_users(request):
    users = User.objects.all()
    return Response(UserSerializer(users, many=True).data)

@api_view(['GET'])
def list_kost(request):
    kost = Kost.objects.all()           # ambil semua data dari DB
    serializer = KostSerializer(kost, many=True)
    return Response(serializer.data)    # kirim sebagai JSON