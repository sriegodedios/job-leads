from rest_framework import serializers
from .application_serializer import ApplicationItemSerializer
from .referrer_serializer import ReferrerItemSerializer
from leads.models.careers import Company

class CompanyItemSerializer(serializers.ModelSerializer):
    applications =  ApplicationItemSerializer(many=True, read_only=True)
    referrers =  ReferrerItemSerializer(many=True, read_only=True)
    class Meta:
        model = Company
        fields = [
            "id",
            "name",
            "website",
            "careers_url",
            "primary_location",
            "notes",
            'applications',
            'referrers',
            'created_at',
            'updated_at',
        ]

class CompanyWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = [
            "name", 
            "website",
            "careers_url",
            "primary_location",
            "notes",
        ]

    def validate_name(self, value):
        # Trim and collapse extra spaces

        normalized = " ".join(value.strip().split())

        if not normalized:

            raise serializers.ValidationError("Company name is required.")

        queryset = Company.objects.filter(name__iexact=normalized)

        # Allow update without failing against itself

        if self.instance:

            queryset = queryset.exclude(pk=self.instance.pk)

        if queryset.exists():

            raise serializers.ValidationError("A company with this name already exists.")

        return normalized

    def validate_website(self, value):

        return self._validate_http_url(value, "website")

    def validate_careers_url(self, value):

        return self._validate_http_url(value, "careers URL")

    def _validate_http_url(self, value, field_name):

        if not value:

            return value

        if not value.startswith(("http://", "https://")):

            raise serializers.ValidationError(

                f"The {field_name} must start with http:// or https://."

            )

        return value.strip()

    def validate(self, attrs):

        website = attrs.get("website")

        careers_url = attrs.get("careers_url")

        if website:

            attrs["website"] = website.strip()

        if careers_url:

            attrs["careers_url"] = careers_url.strip()

        return attrs
