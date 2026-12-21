# Utsav Events: Next.js + MySQL event website

Pages: Home, About, Services, Events (with category filter), Event detail, Contact (saves to MySQL).

## 1. Requirements
- Node.js 18.17 or newer (https://nodejs.org)
- MySQL 8 (or MariaDB 10.5+)

## 2. Create the database
Run these from the project folder (you will be asked for your MySQL root password):

    mysql -u root -p < database/schema.sql
    mysql -u root -p < database/seed.sql

Optional but recommended, create a dedicated user. Edit the password in the file first:

    mysql -u root -p < database/create_user.sql

Check it worked:

    mysql -u root -p -e "USE event_management; SELECT title, event_date FROM events;"

## 3. Configure the app
    cp .env.example .env.local      (Windows: copy .env.example .env.local)

Open `.env.local` and set DB_USER and DB_PASSWORD to match the user you created
(or `root` and your root password for a quick local test).

## 4. Run
    npm install
    npm run dev

Open http://localhost:3000

## 5. See contact messages
    mysql -u root -p -e "USE event_management; SELECT id, name, email, subject, created_at FROM contact_messages ORDER BY id DESC;"

## 5. Admin panel

Set `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and `SITE_URL` in `.env.local`,
then open `/admin`. The panel manages events, published/draft blogs, gallery items, testimonials,
and clients. Run `database/schema.sql` again after pulling changes to create the new content tables
and event fields.

## Role-based access

For multiple team accounts, set `ADMIN_USERS` as a JSON array:

    ADMIN_USERS=[{"username":"admin","password":"change-me","role":"super_admin"},{"username":"editor","password":"change-me","role":"editor"},{"username":"writer","password":"change-me","role":"author"},{"username":"reviewer","password":"change-me","role":"viewer"}]

- `super_admin` and `admin`: full create, edit and delete access to all content.
- `editor`: manage events, blogs, gallery, testimonials and clients.
- `author`: manage blogs only.
- `viewer`: read-only access to content lists.

## Phase 1 authentication setup

Run the safe role and staff-account migration once:

    mysql -u event_user -p event_management < database/migrations/001_phase1_auth_rbac.sql

Set strong `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` values in `.env.local`,
then create the initial hashed staff administrator:

    npm run seed:admin

The seed script uses MySQL credentials from `.env.local` and stores an scrypt password hash.
Restart `npm run dev` after changing authentication environment variables.

## 6. Customise
- Business name, address, phone, email, and the services list: `lib/site.js`
- Colours and fonts: top of `app/globals.css` (`:root` variables) and `app/layout.js`
- Add events: INSERT rows into the `events` table (see `database/seed.sql` for the format)

## Troubleshooting
- "Access denied for user": DB_USER / DB_PASSWORD in `.env.local` do not match MySQL. Restart `npm run dev` after editing.
- "Unknown database": run `database/schema.sql` first.
- "ECONNREFUSED": MySQL is not running. Start the MySQL service.
- Events list is empty: run `database/seed.sql`, and check the terminal for `[db]` errors.

## Production
    npm run build
    npm start
Set the same DB_* environment variables on your server or hosting platform.
