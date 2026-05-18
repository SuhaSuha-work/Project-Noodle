#!/bin/bash
set -e

DB_NAME="noodles"

echo "🚀 Starting MongoDB JSON import..."

sleep 3

echo "➡️ Importing HIGH priority collections..."
mongoimport --db "$DB_NAME" --collection v2_token \
  --file /docker-entrypoint-initdb.d/v2_token.json --jsonArray --drop
echo "✔ v2_token loaded"

mongoimport --db "$DB_NAME" --collection v2_token_overview \
  --file /docker-entrypoint-initdb.d/v2_token_overview.json --jsonArray --drop
echo "✔ v2_token_overview loaded"

echo "🎉 JSON import finished for high-priority collections!"