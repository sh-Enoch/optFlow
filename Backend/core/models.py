from django.db import models
import uuid
from accounts.models import TenantProfile

# Create your models here.

class MediaAssets(models.Model):
    """"
        core model for storing media assets.
    """

    STATE_OPTIONS = [
        ('QUEUED', 'Queued for processing'),
        ('PROCESSING', 'Optimizing asset...'),
        ('COMPLETED', 'Asset optimized and Live'),
        ('FAILED', 'Asset failed to process'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    # ownership tracking for multi-tenant isolation
    tenant = models.ForeignKey(TenantProfile, on_delete=models.CASCADE, related_name='assets')

    # asset metadata
    original_name = models.CharField(max_length=255)
    original_size = models.BigIntegerField()
    optimized_size = models.BigIntegerField(null=True, blank=True)

    # asset state tracking
    state = models.CharField(max_length=20, choices=STATE_OPTIONS, default='QUEUED')
    error_message = models.TextField(null=True, blank=True) 

    # cloud Storage locations
    storage_path_raw = models.CharField(max_length=1024,)
    cdn_url_avif = models.URLField(max_length=1024, null=True, blank=True)
    cdn_url_webp = models.URLField(max_length=1024, null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    def __str__(self):
        return f"{self.original_name} -- {self.state}"


