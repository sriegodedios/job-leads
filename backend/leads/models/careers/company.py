from django.db import models
import shortuuid

def generate_company_id():
    return f"{shortuuid.ShortUUID().random(length=8)}"


class Company(models.Model):
    id = models.CharField(
        primary_key=True,
        max_length=8,
        default=generate_company_id,
        editable=False,
        unique=True,
    )
    name = models.CharField(max_length=255, unique=True)
    website = models.URLField(blank=True)
    careers_url = models.URLField(blank=True)
    primary_location = models.CharField(max_length=255, blank=True) 
    description = models.TextField(blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
