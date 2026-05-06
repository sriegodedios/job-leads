from django.db import models

import shortuuid


def generate_referral_id():
    return f"{shortuuid.ShortUUID().random(length=9)}"


class Referral(models.Model):
    id = models.CharField(
        primary_key=True,
        max_length=9,
        default=generate_referral_id,
        editable=False,
        unique=True,
    )

    application = models.OneToOneField(
        "leads.Application",
        on_delete=models.CASCADE,
        related_name="referral",
    )

    referrer = models.ForeignKey(
        "leads.Referrer",
        on_delete=models.CASCADE,
        related_name="referrals",
    )

    created_at = models.DateTimeField(auto_now_add=True)


    

    
