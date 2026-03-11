from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Issue
import os
from django.conf import settings


@api_view(['POST'])
def report_issue(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)

    data = request.data
    issue_type = data.get('issue_type', '')
    description = data.get('description', '')
    booking_id = data.get('booking_id', '')

    if not issue_type or not description:
        return Response({'error': 'issue_type and description are required.'}, status=400)

    image_path = None
    if 'image' in request.FILES:
        img = request.FILES['image']
        os.makedirs(settings.MEDIA_ROOT / 'issues', exist_ok=True)
        path = settings.MEDIA_ROOT / 'issues' / img.name
        with open(path, 'wb+') as f:
            for chunk in img.chunks():
                f.write(chunk)
        image_path = f'/media/issues/{img.name}'

    issue = Issue.objects.create(
        user=request.user,
        passenger_name=request.user.name or request.user.username,
        booking_id=booking_id,
        issue_type=issue_type,
        description=description,
        image_path=image_path,
        status='pending'
    )

    return Response({'message': 'Issue reported successfully.', 'issue': issue.to_dict()}, status=201)


@api_view(['GET'])
def my_issues(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)
    issues = Issue.objects.filter(user=request.user).order_by('-created_at')
    return Response({'issues': [i.to_dict() for i in issues]})


@api_view(['GET'])
def admin_issues(request):
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)
    issues = Issue.objects.all().order_by('-created_at')
    return Response({'issues': [i.to_dict() for i in issues]})


@api_view(['PATCH'])
def update_issue(request, issue_id):
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)
    try:
        issue = Issue.objects.get(id=issue_id)
    except Issue.DoesNotExist:
        return Response({'error': 'Issue not found'}, status=404)
        
    data = request.data
    if 'status' in data:
        issue.status = data['status']
    if 'admin_response' in data:
        issue.admin_response = data['admin_response']
    issue.save()
    return Response({'issue': issue.to_dict()})
