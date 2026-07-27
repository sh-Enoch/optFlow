import os
import uuid
from .models import MediaAssets
from django.core.files import uploadedfile
from django.db import transaction
from django.core.exceptions import PermissionDenied, ValidationError



class MediaAssetService:

    @staticmethod
    def validate_tenant_quota(incoming_file_size: int, tenant_profile):
        """
        Validates if the incoming file size exceeds the tenant's quota.
        Raises a ValidationError if the quota is exceeded.
        """
        available_bandwidth = tenant_profile.bandwidth_allowance - tenant_profile.bandwidth_used
        if available_bandwidth <= 0 or incoming_file_size > available_bandwidth:
            raise PermissionDenied("allocated Quota exceeded. Please upgrade your plan or delete some assets to free up space.")
        
        
    @classmethod
    def ingest_raw_asset(cls, tenant_profile, file_object: uploadedfile) -> MediaAssets:
        """
        Handles the entire ingestion pipeline atomically.
        Streams to Private Bucket -> Commits to DB -> Triggers Redis Broker.
        """
        file_name = file_object.name
        file_size = file_object.size
        # validate tenant quota
        cls.validate_tenant_quota(file_size, tenant_profile)


        # create a unique deterministic identifier
        asset_id = uuid.uuid4()
        file_extension = os.path.splitext(file_name)[1].lower()

        # Construct isolated path: private-vault/tenant_id/asset_id.ext
        private_storage_path = f"raw-uploads/{tenant_profile.id}/{asset_id}{file_extension}"

        # database transaction block.
        # if cloud upload fails, we roll back. if DB fails we don't queue celery task.
        with transaction.atomic():
            asset = MediaAssets.objects.create(
                id = asset_id,
                tenant = tenant_profile,
                original_name = file_name,
                original_size = file_size,
                status = 'QUEUED',
                storage_path_raw = private_storage_path
            )


            # 4. Stream Raw File directly to Private Bucket
            # (This isolates the raw asset from public internet access)
            cls._upload_to_private_bucket(file_object, private_storage_path)

        # 5. Hand-off token signature to Celery Task via Redis
            # optimize_media_asset_task.delay(str(asset.id))
            
        return asset

    @staticmethod
    def _upload_to_private_bucket(file_obj, destination_path: str):
        """
        Low-level cloud storage wrapper. Streams chunked binary data 
        directly to your cloud provider without blowing up RAM memory.
        """
        # Example using a standard cloud storage abstraction:
        # storage_client.bucket('my-private-vault').upload(file_obj.chunks(), destination_path)
        pass