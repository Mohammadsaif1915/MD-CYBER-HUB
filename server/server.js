import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { initDB, runQuery, getQuery, allQuery } from './db.js';
import { sendEnquiryReceiptMail, sendEnquiryCompletedMail } from './mail.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  },
});

app.use(cors());
app.use(express.json());

// Initialize SQLite database
initDB();

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// REST API Endpoints

// GET all enquiries
app.get('/api/enquiries', async (req, res) => {
  try {
    const rows = allQuery('SELECT * FROM enquiries ORDER BY date DESC, id DESC');
    // Parse custom_fields back to objects
    const parsedRows = rows.map((row) => ({
      ...row,
      custom_fields: row.custom_fields ? JSON.parse(row.custom_fields) : {},
      // Keep frontend compat (map service_title to service)
      service: row.service_title,
    }));
    res.json(parsedRows);
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    res.status(500).json({ error: 'Database query failed' });
  }
});

// POST new enquiry
app.post('/api/enquiries', async (req, res) => {
  const { name, email, phone, serviceId, serviceTitle, subject, message, customFields } = req.body;
  
  const id = `ENQ-${Math.floor(1000 + Math.random() * 9000)}`;
  const status = 'pending';
  const date = new Date().toISOString().slice(0, 10);
  const customFieldsStr = JSON.stringify(customFields || {});
  
  const resolvedServiceTitle = serviceTitle || subject || 'General Enquiry';
  const resolvedSubject = subject || serviceTitle || 'General Enquiry';
  
  try {
    runQuery(
      `INSERT INTO enquiries (id, name, email, phone, service_id, service_title, subject, message, status, date, custom_fields) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, name, email, phone, serviceId || null, resolvedServiceTitle, resolvedSubject, message, status, date, customFieldsStr]
    );

    const newEnquiry = {
      id,
      name,
      email,
      phone,
      serviceId: serviceId || null,
      serviceTitle: resolvedServiceTitle,
      subject: resolvedSubject,
      service: resolvedServiceTitle, // frontend compatibility
      message,
      status,
      date,
      custom_fields: customFields || {},
    };

    // Broadcast new enquiry to all connected socket clients
    io.emit('new_enquiry', newEnquiry);

    // Send reception confirmation email (asynchronous so it doesn't block response)
    sendEnquiryReceiptMail(newEnquiry);

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully. Our team will contact you shortly.',
      id,
      enquiry: newEnquiry,
    });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    res.status(500).json({ error: 'Failed to save enquiry' });
  }
});

// PATCH update enquiry status
app.patch('/api/enquiries/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  try {
    runQuery('UPDATE enquiries SET status = ? WHERE id = ?', [status, id]);
    const updated = getQuery('SELECT * FROM enquiries WHERE id = ?', [id]);
    
    if (updated) {
      const parsedEnquiry = {
        ...updated,
        custom_fields: updated.custom_fields ? JSON.parse(updated.custom_fields) : {},
        service: updated.service_title,
      };
      
      // Broadcast status update
      io.emit('enquiry_updated', parsedEnquiry);

      // If marked completed, send completion email
      if (status === 'completed') {
        sendEnquiryCompletedMail(parsedEnquiry);
      }

      res.json(parsedEnquiry);
    } else {
      res.status(404).json({ error: 'Enquiry not found' });
    }
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// DELETE enquiry
app.delete('/api/enquiries/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const result = runQuery('DELETE FROM enquiries WHERE id = ?', [id]);
    
    if (result.changes > 0) {
      // Broadcast delete event
      io.emit('enquiry_deleted', id);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Enquiry not found' });
    }
  } catch (error) {
    console.error('Error deleting enquiry:', error);
    res.status(500).json({ error: 'Failed to delete enquiry' });
  }
});

// ── REVIEWS API ─────────────────────────────────────────────────────────────

// GET all reviews
app.get('/api/reviews', async (req, res) => {
  try {
    const rows = allQuery('SELECT * FROM reviews ORDER BY createdAt DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Database query failed' });
  }
});

// POST new review
app.post('/api/reviews', async (req, res) => {
  const { name, review, rating, source } = req.body;
  const id = `REV-${Math.floor(100 + Math.random() * 900)}`;
  const createdAt = new Date().toISOString();
  const actualSource = source || 'Direct Website Client';
  
  try {
    runQuery(
      `INSERT INTO reviews (id, name, review, rating, source, createdAt) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, name, review, rating, actualSource, createdAt]
    );

    const newReview = { id, name, review, rating, source: actualSource, createdAt };
    
    // Broadcast new review to all connected socket clients
    io.emit('new_review', newReview);

    res.status(201).json(newReview);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Failed to save review' });
  }
});

// DELETE review
app.delete('/api/reviews/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = runQuery('DELETE FROM reviews WHERE id = ?', [id]);
    if (result.changes > 0) {
      io.emit('review_deleted', id);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: 'Review not found' });
    }
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
