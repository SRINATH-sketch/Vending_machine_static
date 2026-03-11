import requests
url = "http://127.0.0.1:8000/verify-card"
data = {"cardId": "123456789"}
try:
    response = requests.post(url, json=data)
    print(f"Status: {response.status_code}")
    print(f"Body: {response.json()}")
except Exception as e:
    print(f"Error: {e}")
