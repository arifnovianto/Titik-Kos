from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Kost


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    role = serializers.ChoiceField(choices=['user', 'admin'], default='user')

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        role = validated_data.pop('role', 'user')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password'],
        )
        if role == 'admin':
            user.is_staff = True
        user.save()
        return user


class UserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role']

    def get_role(self, obj):
        return 'admin' if obj.is_staff else 'user'


class KostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Kost
        fields = '__all__'
