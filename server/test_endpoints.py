import requests
import json
import time

BASE_URL = "http://localhost:8080"
AUTH_URL = f"{BASE_URL}/auth"
API_URL = f"{BASE_URL}/api"

def print_step(message):
    print(f"\nExample: {message}")
    print("-" * 50)

def test_onboarding_flow():
    # 1. Register Passenger
    print_step("Registering Passenger")
    passenger_email = f"passenger_{int(time.time())}@test.com"
    password = "password123"
    
    register_payload = {
        "name": "Test Passenger",
        "email": passenger_email,
        "password": password,
        "role": "PASSENGER",
        "phoneNumber": "", # Optional in refactored register
        "address": ""     # Optional in refactored register
    }
    
    try:
        response = requests.post(f"{AUTH_URL}/register", json=register_payload)
        print(f"Register Response: {response.status_code} - {response.text}")
        if response.status_code != 200:
            print("Registration Failed")
            return
    except Exception as e:
        print(f"Registration Error: {e}")
        return

    # 2. Login
    print_step("Logging in")
    login_payload = {
        "email": passenger_email,
        "password": password
    }
    
    token = ""
    try:
        response = requests.post(f"{AUTH_URL}/login", json=login_payload)
        print(f"Login Response: {response.status_code}")
        if response.status_code == 200:
            data = response.json()
            token = data.get("token")
            print("Token received")
        else:
            print("Login Failed")
            return
    except Exception as e:
        print(f"Login Error: {e}")
        return

    headers = {"Authorization": f"Bearer {token}"}

    # 3. Personal Details
    print_step("Submitting Personal Details")
    personal_details = {
        "firstName": "John",
        "lastName": "Doe",
        "city": "Metropolis",
        "state": "NY",
        "addressLine1": "123 Main St",
        "addressLine2": "Apt 4B"
    }
    
    try:
        # Testing URL: /api/users/me/personal-details
        url = f"{API_URL}/users/me/personal-details"
        print(f"POST {url}")
        response = requests.post(url, json=personal_details, headers=headers)
        print(f"Personal Details Response: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Personal Details Error: {e}")

    # 4. KYC Details
    print_step("Submitting KYC Details")
    kyc_details = {
        "aadhaarNumber": "123412341234",
        "panNumber": "ABCDE1234F",
        "phoneNumber": "9876543210"
    }
    
    try:
        url = f"{API_URL}/users/me/kyc-details"
        print(f"POST {url}")
        response = requests.post(url, json=kyc_details, headers=headers)
        print(f"KYC Details Response: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"KYC Details Error: {e}")

    # 5. Check Status
    print_step("Checking Onboarding Status")
    try:
        url = f"{API_URL}/users/me/onboarding-status"
        print(f"GET {url}")
        response = requests.get(url, headers=headers)
        print(f"Status Response: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Status Details Error: {e}")

    # 6. Complete Onboarding
    print_step("Completing Onboarding")
    try:
        url = f"{API_URL}/users/me/complete-onboarding"
        print(f"POST {url}")
        response = requests.post(url, headers=headers)
        print(f"Complete Response: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"Complete Error: {e}")

if __name__ == "__main__":
    test_onboarding_flow()
