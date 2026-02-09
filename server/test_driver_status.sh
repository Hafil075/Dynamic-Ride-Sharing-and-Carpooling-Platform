#!/bin/bash
set -e

# 1. Register a new user for this test
EMAIL="driver_status_test_$(date +%s)@test.com"
echo "Registering $EMAIL..."
curl -s -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Status Test Driver","email":"'"$EMAIL"'","password":"password","phoneNumber":"1122334455","role":"DRIVER"}' > /dev/null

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

# 3. Submit Driver Details
echo "Submitting driver details..."
curl -s -X POST http://localhost:8080/driver/submit-details \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"panNumber":"STATUS1234","carName":"Car Status","carMake":"Ford","vehicleNumber":"KA05ST1234","rcNumber":"RCSTATUS","rcExpiry":"2030-01-01"}'

# 4. Get Profile and verify STATUS
echo "Fetching Profile..."
PROFILE_RESPONSE=$(curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/users/me)
echo "Profile Response: $PROFILE_RESPONSE"

if echo "$PROFILE_RESPONSE" | grep -q '"status":"PENDING"'; then
  echo "SUCCESS: Status is PENDING."
else
  echo "FAILURE: Status is NOT PENDING."
  exit 1
fi
