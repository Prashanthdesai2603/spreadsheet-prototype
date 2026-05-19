from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SpreadsheetViewSet, TemplateViewSet, TemplateFieldViewSet, TemplateSubmissionViewSet

router = DefaultRouter()
router.register(r'spreadsheets', SpreadsheetViewSet)
router.register(r'templates', TemplateViewSet)
router.register(r'fields', TemplateFieldViewSet)
router.register(r'submissions', TemplateSubmissionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
