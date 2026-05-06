from django.db import models


class CoolDown(models.Model):
    
    company = models.OneToOneField(
        "leads.Company",
        on_delete=models.CASCADE,  
        related_name="cooldown",
    )
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
