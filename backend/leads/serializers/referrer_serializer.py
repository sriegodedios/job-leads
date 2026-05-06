from rest_framework import serializers

from leads.models.careers import Referrer


class ReferrerItemSerializer(serializers.ModelSerializer):
    company_name = serializers.SerializerMethodField()

    class Meta:
        model = Referrer
        fields = [
            "id",
            "first_name",
            "last_name",
            "company",
            "company_name",
            "is_active",
            "role_title",
            "linkedin",
            "email",
            "phone",
            "notes",
            "created_at",
            "updated_at",
        ]

    def get_company_name(self, obj):
        return obj.company.name if obj.company else None


class ReferrerWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Referrer
        fields = [
            "first_name",
            "last_name",
            "company",
            "is_active",
            "role_title",
            "linkedin",
            "email",
            "phone",
            "notes",
        ]

    def validate_first_name(self, value):
        normalized = " ".join(value.strip().split())

        if not normalized:
            raise serializers.ValidationError("First name is required.")

        return normalized

    def validate_last_name(self, value):
        normalized = " ".join(value.strip().split())

        if not normalized:
            raise serializers.ValidationError("Last name is required.")

        return normalized

    def validate_role_title(self, value):
        normalized = " ".join(value.strip().split())

        if not normalized:
            raise serializers.ValidationError("Role title is required.")

        return normalized

    def validate_linkedin(self, value):
        if not value:
            return value

        value = value.strip()

        if not value.startswith(("http://", "https://")):
            raise serializers.ValidationError(
                "LinkedIn URL must start with http:// or https://."
            )

        if "linkedin.com/in/" not in value:
            raise serializers.ValidationError("LinkedIn URL is not valid.")

        return value

    def validate_email(self, value):
        if not value:
            return value

        return value.strip().lower()

    def validate_notes(self, value):
        if not value:
            return value

        return value.strip()

    def validate(self, attrs):
        linkedin = attrs.get("linkedin", getattr(self.instance, "linkedin", ""))
        email = attrs.get("email", getattr(self.instance, "email", ""))
        phone = attrs.get("phone", getattr(self.instance, "phone", None))

        has_linkedin = bool(linkedin and str(linkedin).strip())
        has_email = bool(email and str(email).strip())
        has_phone = bool(phone and str(phone).strip())

        if not any([has_linkedin, has_email, has_phone]):
            raise serializers.ValidationError(
                "At least one contact method is required: phone, email, or LinkedIn."
            )

        return attrs
