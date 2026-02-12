#!/bin/bash

# Base URL
URL="http://localhost:8080"

echo "=================================================="
echo "TEST 1: Register a new user (Passenger)"
echo "=================================================="

REGISTER_PAYLOAD='{
  "firstName": "Test",
  "lastName": "User",
  "email": "testuser_v2@example.com",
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
}'

# Using a new email to avoid "Email already in use" error if re-running
# Or we can just ignore the error if it exists.

curl -s -X POST "$URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "$REGISTER_PAYLOAD"

echo -e "\n\n"

echo "=================================================="
echo "TEST 2: Login as Admin"
echo "=================================================="

ADMIN_LOGIN_PAYLOAD='{
  "email": "admin@rideshare.com",
  "password": "admin123"
}'

ADMIN_RESPONSE=$(curl -s -X POST "$URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "$ADMIN_LOGIN_PAYLOAD")

echo "Admin Response: $ADMIN_RESPONSE"

# Parse Token using Python
ADMIN_TOKEN=$(echo $ADMIN_RESPONSE | python3 -c "import sys, json; print(json.load(sys.stdin)['token'])")

if [ "$ADMIN_TOKEN" == "None" ] || [ -z "$ADMIN_TOKEN" ]; then
  echo "Admin login failed!"
  exit 1
fi

echo "Admin Token: $ADMIN_TOKEN"
echo -e "\n"

echo "=================================================="
echo "TEST 3: Get Pending Users"
echo "=================================================="

PENDING_USERS=$(curl -s -X GET "$URL/admin/pending-users" \
  -H "Authorization: Bearer $ADMIN_TOKEN")

echo "Pending Users Response (first 200 chars): ${PENDING_USERS:0:200}..."

# Parse User ID using Python
# We find the user with email 'testuser_v2@example.com'
USER_ID=$(echo $PENDING_USERS | python3 -c "import sys, json; users = json.load(sys.stdin); user = next((u for u in users if u['email'] == 'testuser_v2@example.com'), None); print(user['id'] if user else 'None')")

if [ "$USER_ID" == "None" ]; then
  echo "Target pending user not found!"
  exit 1
fi

echo "Found Pending User ID: $USER_ID"
echo -e "\n"

echo "=================================================="
echo "TEST 4: Approve User"
echo "=================================================="

curl -v -X POST "$URL/admin/users/$USER_ID/approve" \
  -H "Authorization: Bearer $ADMIN_TOKEN" 

echo -e "\n\n"
echo "CHECK SERVER LOGS FOR GENERATED PASSWORD NOW!"
