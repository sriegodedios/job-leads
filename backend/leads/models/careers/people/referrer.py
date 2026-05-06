from django.core.exceptions import ValidationError
from django.db import models
from phonenumber_field.modelfields import PhoneNumberField

import shortuuid

def generate_referrer_id():
    return f"{shortuuid.ShortUUID().random(length=8)}"

class Referrer(models.Model):
    id = models.CharField(
        primary_key=True,
        max_length=8,
        default=generate_referrer_id,
        editable=False,
        unique=True,
    )
    first_name = models.CharField(max_length=65)
    last_name = models.CharField(max_length=65)
    company = models.ForeignKey(
        "leads.Company",
        on_delete=models.CASCADE,
        related_name="referrers",
    )
    is_active = models.BooleanField(default=True)
    role_title = models.CharField(max_length=255)
    linkedin = models.URLField(blank=True)
    email = models.EmailField(blank=True)
    phone = PhoneNumberField(blank=True, null=True, unique=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def clean(self):
        super().clean()

        if not any([self.linkedin, self.email, self.phone]):
            raise ValidationError(
                "At least one contact method is required: phone, email, or LinkedIn."
            )



