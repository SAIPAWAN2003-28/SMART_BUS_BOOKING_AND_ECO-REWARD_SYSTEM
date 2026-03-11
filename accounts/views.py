from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import User


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    # Custom claims are added automatically by SimpleJWT if configured, 
    # but we can also add them manually if needed for compatibility.
    refresh['email'] = str(user.email)
    refresh['name'] = str(user.name) if user.name else ""
    refresh['role'] = str(user.role) if user.role else "passenger"
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    data = request.data
    name = data.get('name', '').strip()
    email = data.get('email', '').strip().lower()
    phone = data.get('phone', '').strip()
    password = data.get('password', '')

    if not all([name, email, password]):
        return Response({'error': 'Name, email, and password are required.'}, status=400)

    if User.objects.filter(email=email).exists():
        return Response({'error': 'Email already registered.'}, status=400)

    try:
        # Use create_user to handle password hashing
        # Sync name to first_name for better visibility in some DB tools
        user = User.objects.create_user(
            email=email,
            password=password,
            name=name,
            first_name=name[:30], # Sync first 30 chars
            phone=phone,
            username=email # Use email as username for now as fallback
        )

        # Create initial reward record
        from rewards.models import Reward
        Reward.objects.create(user=user)

        tokens = get_tokens_for_user(user)
        return Response({
            'message': 'Registration successful.',
            'user': user.to_dict(),
            **tokens,
        }, status=status.HTTP_201_CREATED)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    data = request.data
    email = data.get('email', '').strip().lower()
    password = data.get('password', '')

    if not email or not password:
        return Response({'error': 'Email and password required.'}, status=400)

    user = authenticate(request, username=email, password=password)
    if not user:
        return Response({'error': 'Invalid credentials.'}, status=401)

    if not user.is_active:
        return Response({'error': 'Account is deactivated.'}, status=403)

    tokens = get_tokens_for_user(user)
    return Response({
        'message': 'Login successful.',
        'user': user.to_dict(),
        **tokens,
    })


@api_view(['GET', 'PATCH'])
def get_me(request):
    # DRF with JWT handles user population in request.user
    if not request.user.is_authenticated:
        return Response({'error': 'Not authenticated'}, status=401)

    if request.method == 'PATCH':
        user = request.user
        data = request.data
        user.name = data.get('name', user.name)
        user.phone = data.get('phone', user.phone)
        user.address = data.get('address', user.address)
        user.save()
        return Response({'message': 'Profile updated', 'user': user.to_dict()})

    return Response({'user': request.user.to_dict()})


@api_view(['GET'])
def get_all_users(request):
    """Admin: get all users."""
    if not request.user.is_authenticated or request.user.role != 'admin':
        return Response({'error': 'Forbidden'}, status=403)

    users = User.objects.all()
    return Response({'users': [u.to_dict() for u in users]})
