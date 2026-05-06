from rest_framework.routers import DefaultRouter
from .views.company_view import CompanyViewSet, CompanyDetailView
from .views.application_view import ApplicationViewSet, ApplicationDetailView
from .views.referrer_view import ReferrerViewSet, ReferrerDetailView
from django.urls import path, include

urlpatterns = [
    path('companies/', CompanyViewSet.as_view()), 
    path('companies/<str:id>/', CompanyDetailView.as_view()),
    path('applications/', ApplicationViewSet.as_view()), 
    path('applications/<str:id>/', ApplicationDetailView.as_view()),
    path('referrers/', ReferrerViewSet.as_view()),
    path('referrers/<str:id>/', ReferrerDetailView.as_view()),
]
