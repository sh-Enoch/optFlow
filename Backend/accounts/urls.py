from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterTenantView, CurrentUserView

urlpatterns = [
    # 1. Handled by SimpleJWT internally (Login + Refresh Operations)
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # 2. Handled by our custom accounts code (Onboarding Operations)
    path('register/', RegisterTenantView.as_view(), name='tenant_register'),
    path('me/', CurrentUserView.as_view(), name='me'),

]