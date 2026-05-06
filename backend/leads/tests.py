from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone
from rest_framework import status

from leads.models.careers import Application, Company, Referral, Referrer
from leads.serializers.referral_serializer import (
    ReferralItemSerializer,
    ReferralWriteSerializer,
)
from leads.serializers.application_serializer import (
    ApplicationItemSerializer,
    ApplicationPatchSerializer,
    ApplicationWriteSerializer,
)
from leads.serializers.referrer_serializer import ReferrerWriteSerializer


class ReferrerTests(TestCase):
    def setUp(self):
        self.company = Company.objects.create(
            name="OpenAI",
            website="https://openai.com",
            careers_url="https://openai.com/careers",
        )

    def _serializer_data(self, **overrides):
        data = {
            "first_name": "Grace",
            "last_name": "Hopper",
            "company": self.company.id,
            "role_title": "Staff Engineer",
            "linkedin": "",
            "email": "",
            "phone": "",
            "notes": "",
        }
        data.update(overrides)
        return data

    def test_referrer_requires_at_least_one_contact_method(self):
        serializer = ReferrerWriteSerializer(data=self._serializer_data())

        self.assertFalse(serializer.is_valid())
        self.assertIn("non_field_errors", serializer.errors)

    def test_referrer_can_be_created_with_linkedin_only(self):
        serializer = ReferrerWriteSerializer(
            data=self._serializer_data(
                linkedin="https://www.linkedin.com/in/grace-hopper"
            )
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        referrer = serializer.save()

        self.assertEqual(referrer.linkedin, "https://www.linkedin.com/in/grace-hopper")
        self.assertFalse(referrer.phone)

    def test_referrer_model_clean_requires_contact_method(self):
        referrer = Referrer(
            first_name="Grace",
            last_name="Hopper",
            company=self.company,
            role_title="Staff Engineer",
        )

        with self.assertRaises(ValidationError):
            referrer.full_clean()


class ReferralTests(TestCase):
    def setUp(self):
        self.company = Company.objects.create(
            name="OpenAI",
            website="https://openai.com",
            careers_url="https://openai.com/careers",
        )
        self.application = Application.objects.create(
            company=self.company,
            role_title="Staff Engineer",
        )
        self.referrer = Referrer.objects.create(
            first_name="Grace",
            last_name="Hopper",
            company=self.company,
            role_title="Staff Engineer",
            email="grace@example.com",
        )

    def test_referral_links_application_and_referrer(self):
        referral = Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        self.assertEqual(referral.application, self.application)
        self.assertEqual(referral.referrer, self.referrer)
        self.assertEqual(referral, self.application.referral)
        self.assertIn(referral, self.referrer.referrals.all())

    def test_referral_item_serializer_includes_readable_names(self):
        referral = Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        data = ReferralItemSerializer(referral).data

        self.assertEqual(data["application"], self.application.id)
        self.assertEqual(data["application_role_title"], "Staff Engineer")
        self.assertEqual(data["referrer"], self.referrer.id)
        self.assertEqual(data["referrer_name"], "Grace Hopper")

    def test_referral_write_serializer_rejects_second_referral_for_application(self):
        Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )
        other_referrer = Referrer.objects.create(
            first_name="Ada",
            last_name="Lovelace",
            company=self.company,
            role_title="Staff Engineer",
            email="ada@example.com",
        )

        serializer = ReferralWriteSerializer(
            data={
                "application": self.application.id,
                "referrer": other_referrer.id,
            }
        )

        self.assertFalse(serializer.is_valid())
        self.assertIn("application", serializer.errors)

    def test_application_serializer_omits_missing_referral(self):
        data = ApplicationItemSerializer(self.application).data

        self.assertNotIn("referral", data)

    def test_application_serializer_includes_existing_referral(self):
        referral = Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        data = ApplicationItemSerializer(self.application).data

        self.assertEqual(data["referral"]["id"], referral.id)
        self.assertEqual(data["referral"]["referrer"], self.referrer.id)

    def test_application_write_serializer_creates_referral_from_referrer_id(self):
        serializer = ApplicationWriteSerializer(
            data={
                "company": self.company.id,
                "role_title": "Research Engineer",
                "status": Application.Status.SAVED,
                "referral": self.referrer.id,
            }
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertEqual(application.referral.referrer, self.referrer)

    def test_application_write_serializer_allows_no_referral(self):
        serializer = ApplicationWriteSerializer(
            data={
                "company": self.company.id,
                "role_title": "Research Engineer",
                "status": Application.Status.SAVED,
            }
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertFalse(hasattr(application, "referral"))

    def test_application_write_serializer_uses_provided_date_applied(self):
        date_applied = "2026-05-01T19:00:00Z"
        serializer = ApplicationWriteSerializer(
            data={
                "company": self.company.id,
                "role_title": "Research Engineer",
                "status": Application.Status.SUBMITTED,
                "date_applied": date_applied,
            }
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertEqual(
            application.date_applied,
            timezone.datetime(
                2026,
                5,
                1,
                19,
                0,
                tzinfo=timezone.UTC,
            ),
        )

    def test_application_write_serializer_allows_empty_date_applied(self):
        serializer = ApplicationWriteSerializer(
            data={
                "company": self.company.id,
                "role_title": "Research Engineer",
                "status": Application.Status.SAVED,
            }
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertIsNone(application.date_applied)

    def test_application_patch_serializer_updates_one_field(self):
        serializer = ApplicationPatchSerializer(
            self.application,
            data={"status": Application.Status.SUBMITTED},
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertEqual(application.status, Application.Status.SUBMITTED)
        self.assertEqual(application.role_title, "Staff Engineer")

    def test_application_patch_serializer_updates_referral(self):
        other_referrer = Referrer.objects.create(
            first_name="Ada",
            last_name="Lovelace",
            company=self.company,
            role_title="Staff Engineer",
            email="ada@example.com",
        )
        Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        serializer = ApplicationPatchSerializer(
            self.application,
            data={"referral": other_referrer.id},
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertEqual(application.referral.referrer, other_referrer)

    def test_application_patch_serializer_removes_referral(self):
        Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        serializer = ApplicationPatchSerializer(
            self.application,
            data={"referral": None},
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)
        application = serializer.save()

        self.assertFalse(hasattr(application, "referral"))


class ApplicationPatchViewTests(TestCase):
    def setUp(self):
        self.company = Company.objects.create(
            name="OpenAI",
            website="https://openai.com",
            careers_url="https://openai.com/careers",
        )
        self.application = Application.objects.create(
            company=self.company,
            role_title="Staff Engineer",
            status=Application.Status.SAVED,
        )
        self.referrer = Referrer.objects.create(
            first_name="Grace",
            last_name="Hopper",
            company=self.company,
            role_title="Staff Engineer",
            email="grace@example.com",
        )

    def get_application_url(self, application=None):
        application = application or self.application
        return f"/api/leads/applications/{application.id}/"

    def test_patch_updates_role_title(self):
        response = self.client.patch(
            self.get_application_url(),
            data={"role_title": "Principal Engineer"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.application.refresh_from_db()
        self.assertEqual(self.application.role_title, "Principal Engineer")
        self.assertEqual(response.json()["role_title"], "Principal Engineer")

    def test_patch_adds_referral(self):
        response = self.client.patch(
            self.get_application_url(),
            data={"referral": self.referrer.id},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.application.refresh_from_db()
        self.assertEqual(self.application.referral.referrer, self.referrer)
        self.assertEqual(response.json()["referral"]["referrer"], self.referrer.id)

    def test_patch_changes_referral(self):
        Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )
        other_referrer = Referrer.objects.create(
            first_name="Ada",
            last_name="Lovelace",
            company=self.company,
            role_title="Staff Engineer",
            email="ada@example.com",
        )

        response = self.client.patch(
            self.get_application_url(),
            data={"referral": other_referrer.id},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.application.refresh_from_db()
        self.assertEqual(self.application.referral.referrer, other_referrer)
        self.assertEqual(response.json()["referral"]["referrer"], other_referrer.id)

    def test_patch_removes_referral(self):
        Referral.objects.create(
            application=self.application,
            referrer=self.referrer,
        )

        response = self.client.patch(
            self.get_application_url(),
            data={"referral": None},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.application.refresh_from_db()
        self.assertFalse(hasattr(self.application, "referral"))
        self.assertNotIn("referral", response.json())
