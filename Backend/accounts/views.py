from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from .serializers import RegisterTenantSerializer

class RegisterTenantView(APIView):
    # Explicitly open this endpoint up so unauthenticated visitors can sign up
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterTenantSerializer(data=request.data)
        
        if serializer.is_valid():
            # Commits records across models via the serializer script definition
            serializer.save()
            return Response(
                {"message": "Tenant registration initiated successfully."},
                status=status.HTTP_201_CREATED
            )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)