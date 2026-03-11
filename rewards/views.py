from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Reward, Coupon


@api_view(['GET'])
def get_rewards(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)
    # Using get_or_create for robustness
    reward, created = Reward.objects.get_or_create(user=request.user)
    return Response({'rewards': reward.to_dict()})


@api_view(['GET'])
def get_coupons(request):
    coupons = Coupon.objects.filter(is_active=True)
    return Response({'coupons': [c.to_dict() for c in coupons]})


@api_view(['POST'])
def redeem_reward(request):
    if not request.user.is_authenticated:
        return Response({'error': 'Authentication required'}, status=401)
        
    coupon_id = request.data.get('coupon_id')
    try:
        coupon = Coupon.objects.get(id=coupon_id, is_active=True)
    except Coupon.DoesNotExist:
        return Response({'error': 'Invalid or inactive coupon'}, status=400)
        
    try:
        reward = Reward.objects.get(user=request.user)
    except Reward.DoesNotExist:
        return Response({'error': 'Rewards account not found'}, status=404)
        
    if reward.points < coupon.points_required:
        return Response({'error': 'Insufficient points'}, status=400)
        
    reward.points -= coupon.points_required
    reward.save()
    return Response({'message': f"Coupon {coupon.code} redeemed!", 'remaining_points': reward.points})
