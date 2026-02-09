#!/bin/bash
set -e

# 1. Register a new user for this test
EMAIL="driver_pan_test_$(date +%s)@test.com"
echo "Registering $EMAIL..."
curl -s -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"PAN Test Driver","email":"'"$EMAIL"'","password":"password","phoneNumber":"9876543210","role":"DRIVER"}' > /dev/null

# 2. Login
echo "Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"'"$EMAIL"'","password":"password"}')

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Failed to get token"
  exit 1
fi

# 3. Submit Driver Details including PAN
PAN="ABCDE1234F"
echo "Submitting driver details with PAN: $PAN..."
curl -s -X POST http://localhost:8080/driver/submit-details \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"panNumber":"'"$PAN"'","carName":"Car 1","carMake":"Toyota","vehicleNumber":"KA01AB1234","rcNumber":"RC123","rcExpiry":"2030-01-01"}'

# 4. Get Profile and verify PAN
echo "Fetching Profile..."
PROFILE_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/users/me)
echo "Profile Response: $PROFILE_RESPONSE"

if echo "$PROFILE_RESPONSE" | grep -q "$PAN"; then
  echo "SUCCESS: PAN number found in profile."
else
  echo "FAILURE: PAN number NOT found in profile."
  exit 1
fi
