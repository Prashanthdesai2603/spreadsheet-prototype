from rest_framework import viewsets
from .models import Spreadsheet, Template, TemplateField, TemplateSubmission
from .serializers import (
    SpreadsheetSerializer, 
    TemplateSerializer, 
    TemplateFieldSerializer, 
    TemplateSubmissionSerializer
)

class SpreadsheetViewSet(viewsets.ModelViewSet):
    queryset = Spreadsheet.objects.all().order_by('-updated_at')
    serializer_class = SpreadsheetSerializer

class TemplateViewSet(viewsets.ModelViewSet):
    queryset = Template.objects.all().order_by('-updated_at')
    serializer_class = TemplateSerializer

class TemplateFieldViewSet(viewsets.ModelViewSet):
    queryset = TemplateField.objects.all()
    serializer_class = TemplateFieldSerializer

class TemplateSubmissionViewSet(viewsets.ModelViewSet):
    queryset = TemplateSubmission.objects.all().order_by('-created_at')
    serializer_class = TemplateSubmissionSerializer
