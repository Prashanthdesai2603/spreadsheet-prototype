from rest_framework import serializers
from .models import Spreadsheet, Template, TemplateField, TemplateSubmission

class SpreadsheetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Spreadsheet
        fields = '__all__'

class TemplateFieldSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemplateField
        fields = '__all__'

class TemplateSerializer(serializers.ModelSerializer):
    fields = TemplateFieldSerializer(many=True, read_only=True)
    
    class Meta:
        model = Template
        fields = ['id', 'name', 'fields', 'created_at', 'updated_at']

class TemplateSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TemplateSubmission
        fields = '__all__'
