import uuid
import secrets
from django.db import models
from django.contrib.auth.models import  User



class TenantProfile(models.Model):
    """
    Extends Django's Auth. Tracks teant quotas and current global network consumptions
    
    """

    TIER_CHOICES = [
        ('FREE', 'Free (2GB)'),
        ('PRO', 'Pro Tier (50GB)'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='tenant_profile')
    tier = models.CharField(max_length=10, choices=TIER_CHOICES, default='FREE')

    # Storage volume metrics
    bandwidth_allowance = models.BigIntegerField(default=2 * 1024 * 1024 * 1024)  # 2GB for Free tier
    bandwidth_used = models.BigIntegerField(default=0)


    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} {self.tier}"
    

class ApiKey(models.Model):
    """
    Stores metadata for headless developer integration tokens.
    Uses clean cryptographically un-hashed prefix for fast indexing lookup.
    """

    tenant = models.ForeignKey(TenantProfile, on_delete=models.CASCADE, related_name='api_keys')
    name = models.CharField(max_length=64, default="Default Token")
    prefix = models.CharField(max_length=128, unique=True, editable=False)
    hhashed_key = models.CharField(max_length=128, editable=False)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)



from django.db.models.signals import post_save
from django.dispatch import receiver

@receiver(post_save, sender=User)
def manage_tenant_profile_lifecycle(sender, instance, created, **kwargs):
    """Listens directly to User hooks to instantiate profile metadata tables."""
    if created:
        TenantProfile.objects.create(user=instance)