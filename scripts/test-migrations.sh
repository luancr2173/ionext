#!/usr/bin/env bash
# Aplica todas as migrations num Postgres LOCAL descartável e roda os testes de supabase/tests.
# Uso: PGHOST=/tmp/pg PGPORT=54329 PGUSER=postgres scripts/test-migrations.sh
# Nunca aponte para o banco de produção: o script cria e apaga o banco "ionext_migrations_test".
set -euo pipefail
cd "$(dirname "$0")/.."
DB=ionext_migrations_test
psql -q -d postgres -c "drop database if exists $DB" -c "create database $DB"
psql -q -v ON_ERROR_STOP=1 -d "$DB" -f supabase/tests/_supabase_shim.sql
for f in supabase/migrations/*.sql; do
  psql -q -v ON_ERROR_STOP=1 -d "$DB" -f "$f" >/dev/null
done
for t in supabase/tests/*.test.sql; do
  psql -q -v ON_ERROR_STOP=1 -d "$DB" -f "$t"
done
psql -q -d postgres -c "drop database $DB"
