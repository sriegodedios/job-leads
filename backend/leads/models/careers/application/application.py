from django.db import models

import shortuuid


def generate_application_id():
    return f"{shortuuid.ShortUUID().random(length=16)}"


class Application(models.Model):
    class Status(models.TextChoices):
        SAVED = "saved", "Saved"
        SUBMITTED = "submitted", "Submitted"
        IN_PROGRESS = "in_progress", "In Progress"
        OFFER = "offer", "Offer"
        CLOSED = "closed", "Closed"
        PAUSED = "paused", "Paused"
        WITHDRAWN = "withdrawn", "Withdrawn"
        ARCHIVED = "archived", "Archived"

    id = models.CharField(
        primary_key=True,
        max_length=25,
        default=generate_application_id,
        editable=False,
        unique=True,
    )
    company = models.ForeignKey(
        "leads.Company",
        on_delete=models.CASCADE,
        related_name="applications",
    )
    status = models.CharField(
        max_length=50,
        choices=Status.choices,
        default=Status.SAVED,
    )
    role_title = models.CharField(max_length=255)
    job_id = models.CharField(max_length=255, blank=True)
    job_url = models.URLField(blank=True)
    location = models.CharField(max_length=255, blank=True)
    primary_location = models.CharField(max_length=255, blank=True)
    notes = models.TextField(blank=True)
    date_applied = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
