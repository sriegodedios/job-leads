from django.shortcuts import render

# Create your views here.
from rest_framework.permissions import AllowAny

from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from rest_framework.exceptions import ValidationError
from leads.models.careers import Company
from leads.serializers.company_serializer import CompanyItemSerializer, CompanyWriteSerializer

class CompanyViewSet(APIView):
    permission_classes = [AllowAny]

    queryset = Company.objects.all()   # <-- ADD THIS

    def get(self, request):
        queryset = Company.objects.all()
        serializer = CompanyItemSerializer(queryset, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = CompanyWriteSerializer(data=request.data)
        if serializer.is_valid():
            question = serializer.save()
            return Response(CompanyItemSerializer(question).data, status=status.HTTP_201_CREATED)
        
        print("❌ SERIALIZER ERRORS:", serializer.errors)
        print("📦 RAW DATA:", request.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class CompanyDetailView(APIView):
    permission_classes = [AllowAny]
    queryset = Company.objects.all()   # <-- ADD THIS

    def get_object(self, pk):
        try:
            return Company.objects.get(pk=pk)
        except Company.DoesNotExist:
            raise ValidationError({"detail": "Application not found."})

    def get(self, request, id):
        company = self.get_object(id)
        serializer = CompanyItemSerializer(company)
        return Response(serializer.data, status=status.HTTP_200_OK)


    