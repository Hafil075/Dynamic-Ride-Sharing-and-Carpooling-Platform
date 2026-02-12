import requests
import time
import sys

BASE_URL = "http://localhost:8080"
ADMIN_EMAIL = "admin@rideshare.com"
ADMIN_PASSWORD = "admin123"

def print_step(msg):
    print(f"\n{'='*50}\n{msg}\n{'='*50}")

def register_user(email):
    print_step(f"Registering user: {email}")
    payload = {
        "firstName": "Test",
        "lastName": "ForcePass",
        "email": email,
        "contactNumber": "9876543210",
        "role": "PASSENGER",
        "addressLine1": "123 Test St",
        "city": "Test City",
        "state": "Test State",
        "pincode": "123456",
        "tenthMarks": "90",
        "twelfthMarks": "90",
        "ugMarks": "9.0",
        "documentType": "AADHAAR",
        "documentNumber": "1234-5678-9012"
    }
    try:
        resp = requests.post(f"{BASE_URL}/auth/register", json=payload)
        resp.raise_for_status()
        print("Registration successful:", resp.json())
        return True
    except requests.exceptions.HTTPError as e:
        if e.response.status_code == 500 and "Email already in use" in e.response.text:
            print("User already exists, continuing...")
            return True
        print(f"Registration failed: {e}")
        print(e.response.text)
        return False

def login_admin():
    print_step("Logging in as Admin")
    payload = {"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD}
    resp = requests.post(f"{BASE_URL}/auth/login", json=payload)
    resp.raise_for_status()
    print("Admin login successful")
    return resp.json()['token']

def get_user_id(admin_token, email):
    print_step("Getting User ID")
    headers = {"Authorization": f"Bearer {admin_token}"}
    # Pending users
    resp = requests.get(f"{BASE_URL}/admin/pending-users", headers=headers)
    resp.raise_for_status()
    users = resp.json()
    for user in users:
        if user['email'] == email:
            return user['id'], "PENDING"
    
    # Check all users if not pending (maybe already approved)
    resp = requests.get(f"{BASE_URL}/admin/users", headers=headers)
    resp.raise_for_status()
    users = resp.json()
    for user in users:
        if user['email'] == email:
            return user['id'], "APPROVED" if user['isApproved'] else "UNKNOWN"
            
    return None, None

def approve_user(admin_token, user_id):
    print_step(f"Approving User ID: {user_id}")
    headers = {"Authorization": f"Bearer {admin_token}"}
    resp = requests.post(f"{BASE_URL}/admin/users/{user_id}/approve", headers=headers)
    resp.raise_for_status()
    print("User approved. Check server logs for password.")

def login_user(email, password):
    print_step(f"Logging in as {email}")
    payload = {"email": email, "password": password}
    resp = requests.post(f"{BASE_URL}/auth/login", json=payload)
    resp.raise_for_status()
    data = resp.json()
    print("Login successful")
    print(f"isFirstLogin: {data.get('isFirstLogin')}")
    return data

def change_password(token, new_password):
    print_step("Changing password")
    headers = {"Authorization": f"Bearer {token}"}
    payload = {"newPassword": new_password}
    resp = requests.post(f"{BASE_URL}/auth/change-password", json=payload, headers=headers)
    resp.raise_for_status()
    print("Password change successful:", resp.text)

def main():
    email = f"test_force_pass_{int(time.time())}@example.com"
    
    if not register_user(email):
        return

    admin_token = login_admin()
    user_id, status = get_user_id(admin_token, email)
    
    if not user_id:
        print("User not found!")
        return

    if status == "PENDING":
        approve_user(admin_token, user_id)
        # We need the password from the logs. This script can't easily get it unless we pipe logs.
        # So we will stop here and ask manual intervention or try to grep it.
        print(f"\n!!! IMPORTANT !!!\nPlease find the password for {email} in the server logs.\nRun this script again with the password as argument: python3 verify_change_password.py <password>")
        
    elif status == "APPROVED":
        print("User already approved.")
        # If we passed password as arg
        if len(sys.argv) > 1:
            password = sys.argv[1]
            try:
                auth_data = login_user(email, password)
                if auth_data.get('isFirstLogin'):
                    print("User is in First Login state. Changing password...")
                    change_password(auth_data['token'], "newSafePassword123")
                    
                    print("Relogging with new password...")
                    new_auth_data = login_user(email, "newSafePassword123")
                    if not new_auth_data.get('isFirstLogin'):
                        print("SUCCESS: User is NO LONGER in First Login state.")
                    else:
                        print("FAILURE: User is STILL in First Login state.")
                else:
                    print("User is NOT in First Login state (maybe already changed?).")
            except Exception as e:
                print(f"Login/Change failed: {e}")
        else:
             print("Please provide the password as an argument.")

if __name__ == "__main__":
    main()
