from django.db import models

class Spreadsheet(models.Model):
    name = models.CharField(max_length=255)
    workbook_json = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class Template(models.Model):
    name = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

class TemplateField(models.Model):
    FIELD_TYPES = (
        ('text', 'Text'),
        ('number', 'Number'),
        ('date', 'Date'),
        ('dropdown', 'Dropdown'),
        ('checkbox', 'Checkbox'),
        ('multiline', 'Multiline Text'),
    )
    template = models.ForeignKey(Template, related_name='fields', on_delete=models.CASCADE)
    label = models.CharField(max_length=255)
    field_type = models.CharField(max_length=20, choices=FIELD_TYPES)
    required = models.BooleanField(default=False)
    options_json = models.JSONField(null=True, blank=True) # For dropdown options
    default_value = models.CharField(max_length=255, null=True, blank=True)
    sort_order = models.IntegerField(default=0)

    class Meta:
        ordering = ['sort_order']

class TemplateSubmission(models.Model):
    template = models.ForeignKey(Template, related_name='submissions', on_delete=models.CASCADE)
    submission_json = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
