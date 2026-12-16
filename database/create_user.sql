-- Optional but recommended: a dedicated user instead of root.
-- Change the password before running, then use the same one in .env.local
CREATE USER IF NOT EXISTS 'event_user'@'localhost' IDENTIFIED BY 'change_this_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON event_management.* TO 'event_user'@'localhost';
FLUSH PRIVILEGES;
