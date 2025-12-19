import pool from "../config/db.js";
import {
  buildPagination,
  buildPaginationResponse,
} from "../utils/pagination.js";

export const getUserBooks = async (req, res) => {
  try {
    const { q } = req.query;
    const userId = req.user.userId;

    const { limit, offset, page: CurrentPage } = buildPagination(
      req.query.page,
      req.query.limit
    );

    const searchConditions = [];
    const queryParams = [userId];

    searchConditions.push(`ub.user_id = $1`);

    if (q) {
      searchConditions.push(`
        (b.book_title ILIKE $${queryParams.length + 1} OR
        b.book_author ILIKE $${queryParams.length + 1} OR
        b.publisher ILIKE $${queryParams.length + 1} OR
        b.isbn LIKE $${queryParams.length + 1} OR
        b.year_of_publication::TEXT LIKE $${queryParams.length + 1} OR
        b.search_vector @@ plainto_tsquery('english', $${
          queryParams.length + 1
        }))
      `);
      queryParams.push(`%${q}%`);
    }

    const whereClause =
      searchConditions.length > 0
        ? `WHERE ${searchConditions.join(" AND ")}`
        : "";

    const countQuery = `
      SELECT COUNT(*) 
      FROM user_books ub
      JOIN books b ON ub.book_isbn = b.isbn
      ${whereClause}
    `;

    const countResult = await pool.query(countQuery, queryParams);
    const totalItems = parseInt(countResult.rows[0].count, 10);

    const userBooksQuery = `
      SELECT 
        ub.id, ub.book_isbn, ub.added_at,
        b.book_title, b.book_author, b.year_of_publication, 
        b.publisher, b.image_url_s, b.image_url_m, b.image_url_l
      FROM user_books ub
      JOIN books b ON ub.book_isbn = b.isbn
      ${whereClause}
      ORDER BY ub.added_at DESC
      LIMIT $${queryParams.length + 1} 
      OFFSET $${queryParams.length + 2}
    `;

    const booksParams = [...queryParams, limit, offset];
    const booksResult = await pool.query(userBooksQuery, booksParams);

    const response = buildPaginationResponse(
      booksResult.rows,
      totalItems,
      CurrentPage,
      limit
    );

    res.json(response);
  } catch (error) {
    console.error("Error in getUserBooks:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
};

export const getUserBookByISBN = async (req, res) => {
  try {
    const { isbn } = req.params;
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT ub.id, ub.added_at 
       FROM user_books ub 
       WHERE ub.user_id = $1 AND ub.book_isbn = $2`,
      [userId, isbn]
    );

    res.json({
      hasBook: result.rows.length > 0,
      book: result.rows[0] || null,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const addUserBook = async (req, res) => {
  try {
    const { isbn } = req.params;
    const userId = req.user.userId;

    // Check if the book exists (books)
    const bookCheck = await pool.query(
      `SELECT isbn FROM books WHERE isbn = $1`,
      [isbn]
    );

    if (bookCheck.rows.length === 0) {
      return res.status(404).json({ error: "Book is not found in the database" });
    }

    // Check if user has the book already
    const existingBook = await pool.query(
      `SELECT id FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    );

    if (existingBook.rows.length > 0) {
      return res.status(409).json({ 
        error: "Book already exists in the user's collection"
      });
    }

    // Add book to user_books
    const result = await pool.query(
      `INSERT INTO user_books (user_id, book_isbn, added_at)
      VALUES ($1, $2, CURRENT_TIMESTAMP)
      RETURNING id, book_isbn, added_at`,
      [userId, isbn]
    );

    res.status(201).json({
      message: "Book added successfully",
      book: result.rows[0]
    });
    
  } catch (error) {
    console.error("Error in addUserBook", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    })
  }
}

export const deleteUserBook = async (req, res) => {
  try {
    const { isbn } = req.params;
    const userId = req.user.userId;

    // Check if user has the book already
    const existingBook = await pool.query(
      `SELECT id FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    );

    if (existingBook.rows.length === 0) {
      return res.status(409).json({ 
        error: "Book not found in user's collection"
      });
    }

    await pool.query(
      `DELETE FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    )

    res.status(200).json({
      message: "Book removed successfully",
      isbn: isbn
    });
  } catch (error) {
    console.error("Error in deleteUserBook", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    })
  }
}