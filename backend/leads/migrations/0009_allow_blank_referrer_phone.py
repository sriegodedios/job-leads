import copy

from django.db import migrations


def allow_blank_referrer_phone(apps, schema_editor):
    Referrer = apps.get_model("leads", "Referrer")
    field = Referrer._meta.get_field("phone")
    old_field = copy.copy(field)
    new_field = copy.copy(field)

    old_field.blank = False
    old_field.null = False
    new_field.blank = True
    new_field.null = True

    schema_editor.alter_field(Referrer, old_field, new_field)


def require_referrer_phone(apps, schema_editor):
    Referrer = apps.get_model("leads", "Referrer")
    field = Referrer._meta.get_field("phone")
    old_field = copy.copy(field)
    new_field = copy.copy(field)

    old_field.blank = True
    old_field.null = True
    new_field.blank = False
    new_field.null = False

    schema_editor.alter_field(Referrer, old_field, new_field)


class Migration(migrations.Migration):

    dependencies = [
        ("leads", "0008_referrer"),
    ]

    operations = [
        migrations.RunPython(
            allow_blank_referrer_phone,
            reverse_code=require_referrer_phone,
        ),
    ]
