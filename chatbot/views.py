from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


RESPONSES = {
    'book': {
        'text': "To book a bus: Go to 'Search' in the nav, enter source/destination/date, select a bus, pick seats, and pay. Would you like to check specific routes?",
        'options': [
            {'label': "Popular Routes", 'value': "routes"},
            {'label': "Payment Info", 'value': "payment"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'routes': {
        'text': "Our most popular routes are:\n• Bengaluru → Hyderabad\n• Mumbai → Pune\n• Delhi → Agra\n• Chennai → Bengaluru",
        'options': [
            {'label': "Book Now", 'value': "book"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'cancel': {
        'text': "To cancel: Go to Dashboard → My Bookings → Cancel. Policies allow cancellation up to 2h before departure.",
        'options': [
            {'label': "Refund Policy", 'value': "refund"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'reward': {
        'text': "You earn 50 BP per trip! Redeem them for coupons on the Rewards page. Current tier: Elite.",
        'options': [
            {'label': "Available Coupons", 'value': "coupons"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'report': {
        'text': "Report issues via the 'Support Node' in your Dashboard. Provide your Booking ID and issue details.",
        'options': [
            {'label': "Emergency SOS", 'value': "sos"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'sos': {
        'text': "EMERGENCY PROTOCOL: Use the red SOS button at the bottom right. It shares your GPS and alerts our security node.",
        'options': [
            {'label': "Safety Info", 'value': "safety"},
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'menu': {
        'text': "Main Menu: How can I assist your transit intelligence today?",
        'options': [
            {'label': "Book a Bus", 'value': "book"},
            {'label': "Check Rewards", 'value': "reward"},
            {'label': "Cancel Trip", 'value': "cancel"},
            {'label': "Report Issue", 'value': "report"},
            {'label': "Emergency SOS", 'value': "sos"}
        ]
    },
    'hi': {
        'text': "Hello! I'm BusBot. How can I facilitate your journey today?",
        'options': [
            {'label': "Main Menu", 'value': "menu"}
        ]
    },
    'hello': {
        'text': "Greetings! I'm BusBot. Ready for deployment. Select an option below.",
        'options': [
            {'label': "Main Menu", 'value': "menu"}
        ]
    }
}

DEFAULT_RESPONSE = {
    'text': "I'm not sure about that. Would you like to see the main menu or contact support?",
    'options': [
        {'label': "Main Menu", 'value': "menu"},
        {'label': "Support Contact", 'value': "support"}
    ]
}

@api_view(['POST'])
@permission_classes([AllowAny])
def chatbot(request):
    message = request.data.get('message', '').lower().strip()
    
    # Direct match or exact keyword match
    clean_msg = message.replace(' ', '')
    for keyword, data in RESPONSES.items():
        if keyword == message or keyword == clean_msg or keyword in message:
            return Response({'response': data['text'], 'options': data['options']})

    return Response({'response': DEFAULT_RESPONSE['text'], 'options': DEFAULT_RESPONSE['options']})
