import requests
import json
import sys

BASE_URL = "http://localhost:8080"
ADMIN_EMAIL = "admin@rideshare.com"
ADMIN_PASSWORD = "admin123"

# Test Users
PASSENGER_EMAIL = "passenger@test.com"
DRIVER_EMAIL = "driver@test.com"

def print_result(test_name, success, message=""):
    if success:
        print(f"✅ {test_name}: PASSED")
    else:
        print(f"❌ {test_name}: FAILED - {message}")

def get_token(email, password):
    try:
        response = requests.post(f"{BASE_URL}/auth/login", json={"email": email, "password": password})
        if response.status_code == 200:
            return response.json().get("token")
        else:
            print(f"Login failed for {email}: {response.text}")
            return None
    except Exception as e:
        print(f"Login exception: {e}")
        return None

def main():
    print("🚀 Starting Comprehensive API Tests...\n")
    
    # 1. Login Admin
    print("--- Admin Login ---")
    admin_token = get_token(ADMIN_EMAIL, ADMIN_PASSWORD)
    if not admin_token:
        print("❌ Admin login failed. Cannot proceed.")
        return
    print_result("Admin Login", True)
    admin_headers = {"Authorization": f"Bearer {admin_token}"}

    # ==========================
    # PASSENGER FLOW
    # ==========================
    print("\n--- Passenger Flow ---")
    
    # Register
    passenger_payload = {
        "firstName": "Test", "lastName": "Passenger", "email": PASSENGER_EMAIL,
        "contactNumber": "1234567890", "role": "PASSENGER",
        "addressLine1": "123 Main St", "city": "City", "state": "State", "pincode": "10001",
        "tenthMarks": "90%", "twelfthMarks": "85%", "ugMarks": "8.5",
        "documentType": "AADHAAR", "documentNumber": "1234-5678-0001"
    }
    
    # Register might fail if already exists (restart wiped it, so should change)
    resp = requests.post(f"{BASE_URL}/auth/register", json=passenger_payload)
    print_result("Register Passenger", resp.status_code == 200, resp.text)
    
    # Approve Passenger
    # Get pending users
    resp = requests.get(f"{BASE_URL}/admin/pending-users", headers=admin_headers)
    if resp.status_code != 200:
        print_result("Get Pending Users", False, resp.text)
        return
    
    pending_users = resp.json()
    passenger_id = next((u['id'] for u in pending_users if u['email'] == PASSENGER_EMAIL), None)
    
    if not passenger_id:
        print_result("Find Passenger in Pending", False, "User not found")
        # Try finding in all users just in case
        resp = requests.get(f"{BASE_URL}/admin/users", headers=admin_headers)
        all_users = resp.json()
        passenger_id = next((u['id'] for u in all_users if u['email'] == PASSENGER_EMAIL), None)
        if not passenger_id:
             print("User failed to create or fetch.")
             return

    # Approve
    resp = requests.post(f"{BASE_URL}/admin/users/{passenger_id}/approve", headers=admin_headers)
    temp_password = None
    if resp.status_code == 200:
        msg = resp.text
        # Extract password: "User approved successfully! Temporary password: UUID"
        if "Temporary password: " in msg:
            temp_password = msg.split("Temporary password: ")[1].strip()
            print_result("Approve Passenger", True, f"Got password: {temp_password}")
        else:
            print_result("Approve Passenger", False, "Password not found in response")
    else:
        print_result("Approve Passenger", False, resp.text)
        return

    # Login Passenger
    passenger_token = get_token(PASSENGER_EMAIL, temp_password)
    if not passenger_token:
        print_result("Login Passenger", False)
        return
    print_result("Login Passenger", True)
    pass_headers = {"Authorization": f"Bearer {passenger_token}"}
    
    # Test User Endpoints
    resp = requests.get(f"{BASE_URL}/users/me", headers=pass_headers)
    print_result("Get Passenger Profile", resp.status_code == 200)
    
    update_payload = {"name": "Updated Passenger", "phoneNumber": "1111111111", "address": "New Address"}
    resp = requests.put(f"{BASE_URL}/users/me", headers=pass_headers, json=update_payload)
    print_result("Update Passenger Profile", resp.status_code == 200)

    # ==========================
    # DRIVER FLOW
    # ==========================
    print("\n--- Driver Flow ---")
    
    # Register Driver
    driver_payload = passenger_payload.copy()
    driver_payload["email"] = DRIVER_EMAIL
    driver_payload["role"] = "DRIVER"
    driver_payload["documentNumber"] = "1234-5678-0002"
    
    requests.post(f"{BASE_URL}/auth/register", json=driver_payload)
    
    # Approve Driver User Account
    resp = requests.get(f"{BASE_URL}/admin/pending-users", headers=admin_headers)
    pending_users = resp.json()
    driver_user_id = next((u['id'] for u in pending_users if u['email'] == DRIVER_EMAIL), None)
    
    if driver_user_id:
        resp = requests.post(f"{BASE_URL}/admin/users/{driver_user_id}/approve", headers=admin_headers)
        driver_password = resp.text.split("Temporary password: ")[1].strip()
        print_result("Approve Driver User", True)
    else:
        print_result("Approve Driver User", False, "Driver not found in pending")
        return

    # Login Driver
    driver_token = get_token(DRIVER_EMAIL, driver_password)
    driver_headers = {"Authorization": f"Bearer {driver_token}"}
    
    # Submit Driver Details
    app_payload = {
        "panNumber": "ABCDE1234F",
        "carName": "Tesla",
        "carMake": "Model 3",
        "vehicleNumber": "KA-01-AB-1234",
        "rcNumber": "RC123456",
        "rcExpiry": "2030-01-01"
    }
    resp = requests.post(f"{BASE_URL}/driver/submit-details", headers=driver_headers, json=app_payload)
    print_result("Submit Driver Details", resp.status_code == 200, resp.text)
    
    # Approve Driver Application
    resp = requests.get(f"{BASE_URL}/admin/driver-applications", headers=admin_headers)
    apps = resp.json()
    # Find app for this user
    # DriverApplicationResponse has name, email...
    app_id = next((a['applicationId'] for a in apps if a['email'] == DRIVER_EMAIL), None)
    
    if app_id:
        resp = requests.post(f"{BASE_URL}/admin/driver-applications/{app_id}/approve", headers=admin_headers)
        print_result("Approve Driver Application", resp.status_code == 200)
    else:
        print_result("Approve Driver Application", False, "Application not found")
        # Proceeding? Maybe logic failed.
        
    # Vehicle Operations
    print("\n--- Vehicle Operations ---")
    
    # Add Vehicle
    vehicle_payload = {
        "carName": "Honda City",
        "carMake": "Sedan",
        "vehicleNumber": "TN-09-CD-5678",
        "rcNumber": "RC987654321",
        "rcExpiry": "2028-05-20"
    }
    resp = requests.post(f"{BASE_URL}/api/vehicles", headers=driver_headers, json=vehicle_payload)
    print_result("Add Vehicle", resp.status_code == 200, resp.text)
    
    # Get Vehicles
    resp = requests.get(f"{BASE_URL}/api/vehicles", headers=driver_headers)
    vehicles = resp.json()
    print_result("Get Vehicles", resp.status_code == 200 and len(vehicles) > 0)
    
    if vehicles:
        vid = vehicles[0]['id']
        # Update
        vehicles[0]['carName'] = "Honda City Updated"
        resp = requests.put(f"{BASE_URL}/api/vehicles/{vid}", headers=driver_headers, json=vehicles[0])
        print_result("Update Vehicle", resp.status_code == 200)
        
        # Delete
        resp = requests.delete(f"{BASE_URL}/api/vehicles/{vid}", headers=driver_headers)
        print_result("Delete Vehicle", resp.status_code == 200)

if __name__ == "__main__":
    main()
