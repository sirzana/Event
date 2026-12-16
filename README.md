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
