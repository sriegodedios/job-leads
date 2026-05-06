from django.shortcuts import render

# Create your views here.
from rest_framework.permissions import AllowAny

from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from rest_framework.exceptions import ValidationError
from leads.models.careers.application import Application
from leads.serializers.application_serializer import (
    ApplicationItemSerializer,
    ApplicationPatchSerializer,
    ApplicationWriteSerializer,
)

class ApplicationViewSet(APIView):
    permission_classes = [AllowAny]

    queryset = Application.objects.all()   # <-- ADD THIS

    def get(self, request):
        queryset = Application.objects.select_related("company").all()
        serializer = ApplicationItemSerializer(queryset, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = ApplicationWriteSerializer(data=request.data)
        if serializer.is_valid():
            question = serializer.save()
            return Response(ApplicationItemSerializer(question).data, status=status.HTTP_201_CREATED)
        
        print("❌ SERIALIZER ERRORS:", serializer.errors)
        print("📦 RAW DATA:", request.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class ApplicationDetailView(APIView):
    permission_classes = [AllowAny]
    queryset = Application.objects.all()   # <-- ADD THIS

    def get_object(self, pk):
        try:
            return Application.objects.get(pk=pk)
        except Application.DoesNotExist:
            raise ValidationError({"detail": "Application not found."})

    def get(self, request, id):
        application = self.get_object(id)
        serializer = ApplicationItemSerializer(application)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request, id):
        application = self.get_object(id)
        serializer = ApplicationPatchSerializer(application, data=request.data)
        if serializer.is_valid():
            application = serializer.save()
            return Response(ApplicationItemSerializer(application).data, status=status.HTTP_200_OK)

        print("❌ SERIALIZER ERRORS:", serializer.errors)
        print("📦 RAW DATA:", request.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    





    
