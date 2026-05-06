from rest_framework import serializers

from leads.models.careers import Referrer
from leads.models.careers.application import Application

from .referral_serializer import ReferralItemSerializer, ReferralWriteSerializer

class ApplicationItemSerializer(serializers.ModelSerializer):
    company_name = serializers.SerializerMethodField()
    referral = serializers.SerializerMethodField()

    class Meta:
        model = Application
        fields = [
            "id",
            "company",
            "company_name",
            "status",
            "role_title",
            "job_id",
            "job_url",
            "location",
            "primary_location",
            "notes",
            "referral",
            "date_applied",
            "created_at",
            "updated_at"
            
        ]
    
    def get_company_name(self, obj):
        return obj.company.name if obj.company else None

    def get_referral(self, obj):
        if not hasattr(obj, "referral"):
            return None

        return ReferralItemSerializer(obj.referral).data

    def to_representation(self, instance):
        representation = super().to_representation(instance)

        if representation.get("referral") is None:
            representation.pop("referral", None)

        return representation

class ApplicationWriteSerializer(serializers.ModelSerializer):
    referral = serializers.PrimaryKeyRelatedField(
        queryset=Referrer.objects.all(),
        required=False,
        allow_null=True,
        write_only=True,
    )

    class Meta:
        model = Application
        fields = [
            "company",
            "status",
            "role_title",
            "job_id",
            "job_url",
            "date_applied",
            "referral",
        ]

   
    def validate_role_title(self, value):

        normalized = " ".join(value.strip().split())

        if not normalized:

            raise serializers.ValidationError("Role title is required.")

        return normalized

    def validate_job_id(self, value):

        if not value:

            return value

        return value.strip()

    def validate_job_url(self, value):

        if not value:

            return value

        value = value.strip()

        if not value.startswith(("http://", "https://")):

            raise serializers.ValidationError(

                "Job URL must start with http:// or https://."

            )

        return value

    def validate_location(self, value):

        if not value:

            return value

        return " ".join(value.strip().split())

    def validate_notes(self, value):

        if not value:

            return value

        return value.strip()

    def validate(self, attrs):

        company = attrs.get("company", getattr(self.instance, "company", None))

        job_id = attrs.get("job_id", getattr(self.instance, "job_id", ""))

        if company and job_id:

            duplicate_query = Application.objects.filter(

                company=company,

                job_id__iexact=job_id.strip(),

            )

            if self.instance:

                duplicate_query = duplicate_query.exclude(pk=self.instance.pk)

            if duplicate_query.exists():

                raise serializers.ValidationError(

                    {

                        "job_id": "You already have an application for this company and job ID."

                    }

                )

        return attrs

    def create(self, validated_data):
        referrer = validated_data.pop("referral", None)
        application = super().create(validated_data)

        if referrer:
            self._save_referral(application, referrer)

        return application

    def update(self, instance, validated_data):
        should_update_referral = "referral" in validated_data
        referrer = validated_data.pop("referral", None)
        application = super().update(instance, validated_data)

        if should_update_referral and referrer:
            self._save_referral(application, referrer)

        if should_update_referral and referrer is None:
            self._delete_referral(application)

        return application

    def _save_referral(self, application, referrer):
        referral = ReferralWriteSerializer.Meta.model.objects.filter(
            application=application,
        ).first()
        serializer = ReferralWriteSerializer(
            instance=referral,
            data={
                "application": application.pk,
                "referrer": referrer.pk,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        application._state.fields_cache.pop("referral", None)

    def _delete_referral(self, application):
        ReferralWriteSerializer.Meta.model.objects.filter(
            application=application,
        ).delete()
        application._state.fields_cache.pop("referral", None)


class ApplicationPatchSerializer(ApplicationWriteSerializer):
    def __init__(self, *args, **kwargs):
        kwargs["partial"] = True
        super().__init__(*args, **kwargs)
