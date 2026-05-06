from rest_framework import serializers

from leads.models.careers import Referral


class ReferralItemSerializer(serializers.ModelSerializer):
    application_role_title = serializers.SerializerMethodField()
    referrer_name = serializers.SerializerMethodField()

    class Meta:
        model = Referral
        fields = [
            "id",
            "application",
            "application_role_title",
            "referrer",
            "referrer_name",
            "created_at",
        ]

    def get_application_role_title(self, obj):
        return obj.application.role_title if obj.application else None

    def get_referrer_name(self, obj):
        if not obj.referrer:
            return None

        return f"{obj.referrer.first_name} {obj.referrer.last_name}".strip()


class ReferralWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Referral
        fields = [
            "application",
            "referrer",
        ]

    def validate(self, attrs):
        application = attrs.get(
            "application",
            getattr(self.instance, "application", None),
        )
        referrer = attrs.get(
            "referrer",
            getattr(self.instance, "referrer", None),
        )

        duplicate_query = Referral.objects.filter(application=application)

        if self.instance:
            duplicate_query = duplicate_query.exclude(pk=self.instance.pk)

        if duplicate_query.exists():
            raise serializers.ValidationError(
                "This application already has a referral."
            )

        return attrs
