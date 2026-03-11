from django.urls import path
from . import views

urlpatterns = [
    path('report-issue', views.report_issue, name='report_issue'),
    path('myissues', views.my_issues, name='my_issues'),
    path('admin/issues', views.admin_issues, name='admin_issues'),
    path('admin/issues/<int:issue_id>', views.update_issue, name='update_issue'),
]
