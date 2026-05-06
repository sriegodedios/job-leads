from django.shortcuts import render

# Create your views here.
from rest_framework.permissions import AllowAny

from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status

from rest_framework.exceptions import ValidationError
from leads.models.careers.people.referrer import Referrer
from leads.serializers.referrer_serializer import ReferrerItemSerializer, ReferrerWriteSerializer


class ReferrerViewSet(APIView):
    permission_classes = [AllowAny]

    queryset = Referrer.objects.all()   # <-- ADD THIS

    def get(self, request):
        company_id = request.query_params.get("company")
        status = request.query_params.get("status")

        if company_id:
            queryset = queryset.filter(company_id=company_id)
        queryset = Referrer.objects.all()

        if status:
            queryset = queryset.filter(status=status)
        queryset = Referrer.objects.all()

        serializer = ReferrerItemSerializer(queryset, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = ReferrerWriteSerializer(data=request.data)
        if serializer.is_valid():
            referrer = serializer.save()
            return Response(ReferrerItemSerializer(referrer).data, status=status.HTTP_201_CREATED)
        
        print("❌ SERIALIZER ERRORS:", serializer.errors)
        print("📦 RAW DATA:", request.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ReferrerDetailView(APIView):
    permission_classes = [AllowAny]
    queryset = Referrer.objects.all()   # <-- ADD THIS

    def get_object(self, pk):
        try:
            return Referrer.objects.get(pk=pk)
        except Referrer.DoesNotExist:
            raise ValidationError({"detail": "Referrer not found."})

    def get(self, request, id):
        referrer = self.get_object(id)
        serializer = ReferrerItemSerializer(referrer)
        return Response(serializer.data, status=status.HTTP_200_OK)
