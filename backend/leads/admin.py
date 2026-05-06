from django.contrib import admin

from leads.models.careers import Application, Referral


admin.site.register(Application)
admin.site.register(Referral)
