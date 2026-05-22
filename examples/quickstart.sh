#!/bin/bash
# Orizn Visa API — Quick Start (cURL)
# Get your free API key at https://visa.orizn.app

API_KEY="YOUR_API_KEY"

echo "=== Quick Check (no auth) ==="
curl -s "https://visa.orizn.app/api/v1/visa/check?passport=FRA&destination=JPN" | jq .

echo ""
echo "=== Full Details ==="
curl -s -H "x-api-key: $API_KEY" \
  "https://visa.orizn.app/api/v1/visa?passport=FRA&destination=JPN&lang=en" | jq .

echo ""
echo "=== Database Stats (no auth) ==="
curl -s "https://visa.orizn.app/api/v1/visa/stats" | jq .coverage

echo ""
echo "=== Bulk Lookup (Pro plan) ==="
curl -s -H "x-api-key: $API_KEY" \
  "https://visa.orizn.app/api/v1/visa/bulk?passport=FRA&destination=JPN,USA,DEU&lang=en" | jq .

echo ""
echo "=== Policy Changes (Starter plan) ==="
curl -s -H "x-api-key: $API_KEY" \
  "https://visa.orizn.app/api/v1/visa/changes?limit=5" | jq .
