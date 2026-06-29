# from django.contrib import admin
# from django.urls import path
# from rest_framework_simplejwt.views import (
#     TokenObtainPairView,
#     TokenRefreshView,
#     TokenVerifyView
# )


# urlpatterns = [
#     # admin access
#     path('admin/', admin.site.urls),

#     # authentication endpoints
#     path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
#     path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
#      path('api/token/verify/', TokenVerifyView.as_view(), name='token_verify'),

    
# ]

# optflow_project/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    
    path('api/v1/accounts/', include('accounts.urls')), # Mounts accounts app
]