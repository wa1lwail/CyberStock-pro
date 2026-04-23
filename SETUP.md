# CYBERSTOCK PRO | Full-Stack Setup

## Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL

## Backend Setup (Laravel)
1. Enter backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   composer install
   ```
3. Generate application key:
   ```bash
   php artisan key:generate
   ```
4. Configure database in `.env`:
   - Set `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
5. Run migrations and seeders:
   ```bash
   php artisan migrate --seed
   ```
6. Start backend server:
   ```bash
   php artisan serve
   ```

## Frontend Setup (React)
1. Enter frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Default Credentials
- **URL**: http://localhost:5173
- **Email**: admin@cyberstock.com
- **Password**: password123
