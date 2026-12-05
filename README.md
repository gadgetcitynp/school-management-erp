# School Management ERP

A comprehensive school management platform for Nepal.

## Architecture

- Frontend: Next.js App Router with TypeScript, deployed on Vercel.
- Backend: Laravel REST API, hosted separately.
- Database: PostgreSQL.
- Authentication: Laravel Sanctum.
- Background jobs and cache: Redis.
- File storage: S3-compatible object storage.

## Planned modules

- School setup, academic years, classes, sections and subjects
- Student admission, profiles, guardians and Excel import
- Staff, roles, permissions and audit logs
- Attendance and timetable
- Fees, invoices, receipts, concessions and payment tracking
- Exams, marks entry, grading and marksheets
- ID cards and bulk certificates
- Parent/student portals and notifications
- Lessons, homework, quizzes and question banks
- Library, transport, inventory and reports

## Repository layout

- `frontend/` — Next.js web application
- `backend/` — Laravel API

## Development status

Initial repository setup. Application scaffolding and modules will be delivered in phases.

## Security

Never commit credentials, API keys, production environment files or personal student data. Configure secrets through the relevant hosting provider.
