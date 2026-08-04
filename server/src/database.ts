import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import dotenv from 'dotenv';

dotenv.config();

export async function openDb() {
  const db = await open({
    filename: process.env.DATABASE_URL || './database.sqlite',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS flashcards (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('JavaScript', 'React', 'Tailwind CSS', 'NodeJS')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return db;
}