# School Management ERP API

Laravel 12 REST API for the School Management ERP.

## Requirements

- PHP 8.2+
- Composer 2
- PostgreSQL 15+
- PHP extensions required by Laravel and PDO PostgreSQL

## Install

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Configure PostgreSQL credentials and `APP_URL` in `.env` before running migrations.

## API

Base path: `/api/v1`

- `POST /auth/login` — issue a Sanctum bearer token
- `GET /auth/me` — current authenticated user
- `POST /auth/logout` — revoke current token
- `GET /students` — paginated student list; supports `?search=`
- `POST /students` — create student
- `GET /students/{id}` — student details
- `PUT/PATCH /students/{id}` — update student
- `DELETE /students/{id}` — delete student

Protected routes require `Authorization: Bearer {token}`.

## First administrator

Create a school and its first administrator through a secure one-time seeder or a controlled server-side provisioning command before enabling public access. Never commit a production administrator password.

## Multi-school isolation

Student queries are scoped to the authenticated user's `school_id`. Extend this same tenant boundary to every future module and add authorization policies before production.

## Deployment

Host this Laravel API on a PHP-compatible server separately from the Next.js Vercel frontend. Configure PostgreSQL, HTTPS, CORS, queue workers, scheduled tasks, and backups. Keep all secrets in server environment variables.
