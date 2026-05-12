CREATE DATABASE IF NOT EXISTS chatbot_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE chatbot_db;

-- Table structure is handled by SQLAlchemy, but we can seed here if needed or let ORM create tables.
-- Ideally, we let the app create tables on startup or use a migration tool.
-- But for this simplified task, we will rely on `db.create_all()` in the app startup.
