import requests
import sys

BASE_URL = "http://localhost:8080"
EMAIL = "test_force_pass_1770723589@example.com"
PASSWORD = "8dd7ea18"

def login_user(email, password):
    print(f"Logging in as {email}")
    payload = {"email": email, "password": password}
    resp = requests.post(f"{BASE_URL}/auth/login", json=payload)
    try:
        resp.raise_for_status()
    except Exception as e:
        print(f"Login failed: {resp.text}")
        raise e
    data = resp.json()
    print("Login successful")
    print(f"Full response: {data}")
    print(f"firstLogin: {data.get('firstLogin')}")
    return data

def change_password(token, new_password):
    print("Changing password")
    headers = {"Authorization": f"Bearer {token}"}
    payload = {"newPassword": new_password}
    resp = requests.post(f"{BASE_URL}/auth/change-password", json=payload, headers=headers)
    resp.raise_for_status()
    print("Password change successful:", resp.text)

def main():
    try:
        # 1. Login with initial password
        auth_data = login_user(EMAIL, PASSWORD)
        
        if auth_data.get('firstLogin'):
            print("User is in First Login state. Proceeding to change password...")
            
            # 2. Change password
            change_password(auth_data['token'], "newSafePassword123")
            
            # 3. Login with NEW password
            print("Relogging with new password...")
            new_auth_data = login_user(EMAIL, "newSafePassword123")
            
            if not new_auth_data.get('firstLogin'):
                print("SUCCESS: User is NO LONGER in First Login state.")
            else:
                print("FAILURE: User is STILL in First Login state.")
                
            # 4. Try login with OLD password (should fail)
            print("Trying login with old password (should fail)...")
            try:
                login_user(EMAIL, PASSWORD)
                print("FAILURE: Old password still works!")
            except:
                print("SUCCESS: Old password rejected.")
                
        else:
            print("User is NOT in First Login state (maybe already changed?).")
            
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    main()
