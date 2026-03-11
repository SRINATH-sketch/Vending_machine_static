import requests
url = "http://127.0.0.1:8000/register"
data = {
    "cardHolderName": "Agent Test",
    "cardType": "Gold",
    "cardId": "77777",
    "mobileNumber": "0000000000"
}
try:
    response = requests.post(url, json=data)
    print(f"Status: {response.status_code}")
    print(f"Body: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
