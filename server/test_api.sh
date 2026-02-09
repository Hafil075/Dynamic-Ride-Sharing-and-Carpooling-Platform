#!/bin/bash
set -e

# 1. Register
echo "Registering..."
curl -v -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Driver","email":"driver@test.com","password":"password","phoneNumber":"1234567890","role":"DRIVER"}'
echo ""

# 2. Login
echo "Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"driver@test.com","password":"password"}')
echo "Login Response: $LOGIN_RESPONSE"

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"

if [ -z "$TOKEN" ]; then
  echo "Failed to get token"
  exit 1
fi

# 3. Check Profile (Should be INCOMPLETE or PENDING)
echo "Checking Profile..."
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/users/me
echo ""

# 4. Submit Driver Details (Adds first vehicle)
echo "Submitting driver details..."
curl -v -X POST http://localhost:8080/driver/submit-details \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"panNumber":"ABCDE1234F","carName":"Car 1","carMake":"Toyota","vehicleNumber":"KA01AB1234","rcNumber":"RC123","rcExpiry":"2030-01-01"}'
echo ""

# 5. Get Vehicles (Should have 1)
echo "Fetching vehicles (1)..."
curl -v -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/vehicles
echo ""

# 6. Add Second Vehicle
echo "Adding second vehicle..."
curl -v -X POST http://localhost:8080/api/vehicles \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"carName":"Car 2","carMake":"Honda","vehicleNumber":"KA02XY5678","rcNumber":"RC456","rcExpiry":"2031-01-01"}'
echo ""

# 7. Get Vehicles Again (Should have 2)
echo "Fetching vehicles (2)..."
curl -v -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/vehicles
echo ""
