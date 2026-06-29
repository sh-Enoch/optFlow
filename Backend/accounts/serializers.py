from rest_framework import serializers
from django.contrib.auth.models import User
from .models import TenantProfile


class RegisterTenantSerializer(serializers.ModelSerializer):
    """
    Explicitly require email and treat it as username.
    """

    email = serializers.EmailField(required=True)
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['email', 'password']

    def validate_email(self, value):
        # Guard rail prevaent duplicate registrations across tenants.
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def create(self, validated_data):
        #  AUto maps incoming data fields to the respective DB managers.
        # Create core user credentials
        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        # Note: A TenantProfile is automatically tied to this user here
        return user