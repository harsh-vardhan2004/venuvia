#!/bin/bash
set -e

echo "🐘 Initializing Venuvia microservices PostgreSQL databases..."

function create_database() {
  local database=$1
  echo "Checking database '$database'..."
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    SELECT 'CREATE DATABASE $database'
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '$database')\gexec
EOSQL
  echo "Database '$database' ready."
}

create_database "venuvia_auth"
create_database "venuvia_user"
create_database "venuvia_event"
create_database "venuvia_booking"
create_database "venuvia_organizer"
create_database "venuvia_notification"

echo "🐘 All 6 microservices databases initialized successfully!"
