import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import pool from "./config/db.js";


import {
  buildPagination,
  buildPaginationResponse,
} from "./utils/pagination.js";

const app = express();
const PORT = 5000;

dotenv.config();

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json({ type: "application/json" }));



app.get("/api/books", async (req, res) => {
  try {
    const { q, sortBy = "book_title", sortOrder = "ASC" } = req.query;

    const {
      limit: queryLimit,
      offset,
      page: CurrentPage,
    } = buildPagination(req.query.page, req.query.limit);

    const searchConditions = [];
    const queryParams = [];

    if (q) {
      searchConditions.push(`
      (book_title ILIKE $1 OR
      book_author ILIKE $1 OR
      publisher ILIKE $1 OR
      isbn LIKE $1 OR
      year_of_publication::TEXT LIKE $1 OR
      search_vector @@ plainto_tsquery('english', $1))
    `);
      queryParams.push(`%${q}%`);
    }

    const whereClause = searchConditions.length > 0 
      ? `WHERE ${searchConditions.join(' AND ')}` 
      : '';

    const countQuery = `SELECT COUNT(*) FROM books ${whereClause}`;
    const countResult = await pool.query(countQuery, queryParams);
    const totalItems = parseInt(countResult.rows[0].count || '0');

    const validSortColumns = ['book_title', 'book_author', 'year_of_publication', 'publisher', 'created_at', 'isbn'];
    const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'book_title';
    
    const validSortOrders = ['ASC', 'DESC'];
    const order = validSortOrders.includes(sortOrder.toUpperCase()) 
      ? sortOrder.toUpperCase() 
      : 'ASC';

    const dataQuery = `
      SELECT 
        isbn, book_title, book_author, year_of_publication, 
        publisher, image_url_s, image_url_m, image_url_l, created_at
      FROM books 
      ${whereClause}
      ORDER BY ${sortColumn} ${order}
      LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}
    `;

    const finalQueryParams = [...queryParams, queryLimit, offset];
    const dataResult = await pool.query(dataQuery, finalQueryParams);
    const books = dataResult.rows;

    // Build standardized response using our custom pagination utility
    const response = buildPaginationResponse(books, totalItems, CurrentPage, queryLimit);
    
    res.json(response);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ 
      error: 'Internal server error', 
      message: error.message 
    });
  }
});

app.get("/api/books/:isbn", async (req, res) => {
  try {
    const { isbn } = req.params;

    if (!isbn || isbn.trim().length === 0) {
      return res.status(400).json({ error: 'ISBN not found'});
    }

    const query = `
      SELECT
        isbn, book_title, book_author, year_of_publication,
        publisher, image_url_s, image_url_m, image_url_l, created_at
      FROM books
      WHERE isbn = $1
    `;

    const result = await pool.query(query, [isbn.trim()]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found'});
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    })
  }
})

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (error) {
    console.error("Database query error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
