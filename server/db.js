/* server/db.js */
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'data', 'enquiries.db');

let db;
try {
  db = new Database(dbPath, { verbose: console.log });
  console.log('Connected to SQLite database (better-sqlite3) at:', dbPath);
} catch (err) {
  console.error('Database connection error:', err.message);
  throw err;
}

// Helper for DB calls - Synchronous
export const runQuery = (sql, params = []) => {
  const stmt = db.prepare(sql);
  const info = stmt.run(params);
  return { id: info.lastInsertRowid, changes: info.changes };
};

export const getQuery = (sql, params = []) => {
  const stmt = db.prepare(sql);
  return stmt.get(params);
};

export const allQuery = (sql, params = []) => {
  const stmt = db.prepare(sql);
  return stmt.all(params);
};

// Initialize schema - Synchronous
export const initDB = () => {
  const enquiriesSchema = `
    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT NOT NULL,
      service_id TEXT,
      service_title TEXT,
      subject TEXT,
      message TEXT,
      status TEXT DEFAULT 'pending',
      date TEXT NOT NULL,
      custom_fields TEXT
    );
  `;
  const reviewsSchema = `
    CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      review TEXT NOT NULL,
      rating INTEGER NOT NULL,
      source TEXT,
      createdAt TEXT NOT NULL
    );
  `;
  try {
    db.exec(enquiriesSchema);
    db.exec(reviewsSchema);
    console.log('Database schemas initialized.');
    
    // Ensure subject column exists in case db was initialized without it
    try {
      db.exec("ALTER TABLE enquiries ADD COLUMN subject TEXT");
      console.log("Added subject column to enquiries table.");
    } catch (e) {
      // Column might already exist, which is fine
    }
    
    // Seed default data if empty
    const checkEmpty = getQuery('SELECT COUNT(*) as count FROM enquiries');
    if (checkEmpty.count === 0) {
      const defaultEnquiries = [
        { id: 'ENQ-9812', name: 'Rohan Sen', email: 'rohan@gmail.com', phone: '+919988776655', service_title: 'New PAN Card', message: 'I need to apply for PAN, please call back.', status: 'pending', date: '2026-06-28', custom_fields: '{}' },
        { id: 'ENQ-9781', name: 'Tanmoy Roy', email: 'tanmoy@yahoo.com', phone: '+918877665544', service_title: 'Passport Application Assistant', message: 'Urgent tatkaal appointment needed.', status: 'pending', date: '2026-06-27', custom_fields: '{}' },
        { id: 'ENQ-9562', name: 'Megha Shaw', email: 'megha@outlook.com', phone: '+917766554433', service_title: 'ITR Filing', message: 'Form 16 ready, want to file tax return.', status: 'completed', date: '2026-06-25', custom_fields: '{}' },
      ];
      
      for (const enq of defaultEnquiries) {
        runQuery(
          `INSERT INTO enquiries (id, name, email, phone, service_title, message, status, date, custom_fields) 
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [enq.id, enq.name, enq.email, enq.phone, enq.service_title, enq.message, enq.status, enq.date, enq.custom_fields]
        );
      }
      console.log('Seeded default enquiries.');
    }

    const checkReviewsEmpty = getQuery('SELECT COUNT(*) as count FROM reviews');
    if (checkReviewsEmpty.count === 0) {
      const defaultReviews = [
        { id: 'REV-01', name: 'Sourav Ganguly', review: 'Very fast service for my PAN card application. Completely hassle free!', rating: 5, source: 'Google Reviews', createdAt: '2026-05-10T10:00:00.000Z' },
        { id: 'REV-02', name: 'Amit Banerjee', review: 'Excellent support for Aadhaar updates. Staff is very helpful and knowledgeable.', rating: 5, source: 'Direct Website Client', createdAt: '2026-05-15T14:30:00.000Z' },
        { id: 'REV-03', name: 'Priya Das', review: 'Booked tatkaal train tickets effortlessly. MD Cyber Hub is my go-to place now.', rating: 4, source: 'Google Reviews', createdAt: '2026-06-01T09:15:00.000Z' },
        { id: 'REV-04', name: 'Rahul Bose', review: 'Income certificate was generated without me running around govt offices.', rating: 5, source: 'Facebook', createdAt: '2026-06-20T11:45:00.000Z' },
      ];
      
      for (const rev of defaultReviews) {
        runQuery(
          `INSERT INTO reviews (id, name, review, rating, source, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
          [rev.id, rev.name, rev.review, rev.rating, rev.source, rev.createdAt]
        );
      }
      console.log('Seeded default reviews.');
    }
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};
export default db;
