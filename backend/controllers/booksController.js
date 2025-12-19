import pool from "../config/db.js";
import {
  buildPagination,
  buildPaginationResponse,
} from "../utils/pagination.js";

export const getBooks = async (req, res) => {
  try {
    const { q } = req.query;

    // Setting up pagination
    const {
      limit,
      offset,
      page: CurrentPage,
    } = buildPagination(req.query.page, req.query.limit);

    // Initializing search arrays & params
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

    const whereClause =
      searchConditions.length > 0
        ? `WHERE ${searchConditions.join(" AND ")}`
        : "";

    const countQuery = `SELECT COUNT(*) FROM books ${whereClause}`;
    const countResult = await pool.query(countQuery, queryParams);
    const totalItems = parseInt(countResult.rows[0].count || "0");

    const booksQuery = `
      SELECT 
        isbn, book_title, book_author, year_of_publication, 
        publisher, image_url_s, image_url_m, image_url_l, created_at
      FROM books 
      ${whereClause}
      ORDER BY book_title ASC
      LIMIT $${queryParams.length + 1} 
      OFFSET $${queryParams.length + 2}
    `;

    const booksParams = [...queryParams, limit, offset];
    const booksResult = await pool.query(booksQuery, booksParams);

    const response = buildPaginationResponse(
      booksResult.rows,
      totalItems,
      CurrentPage,
      limit
    );

    res.json(response);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
};

export const getBookByISBN = async (req, res) => {
  try {
    const { isbn } = req.params;

    if (!isbn || isbn.trim().length === 0) {
      return res.status(400).json({ error: "ISBN not found" });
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
        return res.status(404).json({ error: "Book not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({
        error: "Internal server error",
        message: error.message,
    })
  }
};
