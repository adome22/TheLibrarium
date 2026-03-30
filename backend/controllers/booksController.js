import pool from "../config/db.js";
import {
  buildPagination,
  buildPaginationResponse,
} from "../utils/pagination.js";

export const getBooks = async (req, res) => {
  try {
    // Get the search query (q) parameter from the request URL.
    const { q } = req.query;

    // Calling buildPagination to parse and validate page and limit from query params.
    const {
      limit,
      offset,
      page: CurrentPage,
    } = buildPagination(req.query.page, req.query.limit);

    // Initializing search arrays and params for WHERE clause and parameter values
    const searchConditions = [];
    const queryParams = [];

    // if q is provided
    if (q) {
      // Pushing matching columns to search conditions array. 
      // ILIKE is for case-insensitive matching.
      // LIKE is sufficient enough for numbers, since there is no casing.
      // ::TEXT changes the number to text to allow LIKE search on numbers.
      // PostgreSQL's full-text search via search_vector and plainto_tsquery, for more advanced matching
      searchConditions.push(`
        (book_title ILIKE $1 OR
        book_author ILIKE $1 OR
        publisher ILIKE $1 OR
        isbn LIKE $1 OR
        year_of_publication::TEXT LIKE $1 OR
        search_vector @@ plainto_tsquery('english', $1))
      `);
      // Pushing the query parameters to the queryParams array.
      queryParams.push(`%${q}%`);
    }

    // Building the final WHERE clause by joining conditions with AND (or not, if there aren't any conditions).
    const whereClause =
      searchConditions.length > 0
        ? `WHERE ${searchConditions.join(" AND ")}`
        : "";

    // Counting total books that match the WHERE clause.
    const countQuery = `SELECT COUNT(*) FROM books ${whereClause}`;
    // Using the countQuery and queryParams to query from the database. 
    const countResult = await pool.query(countQuery, queryParams);
    // Parsing the countResult rows count as integer, defaulting to 0.
    const totalItems = parseInt(countResult.rows[0].count || "0");

    // Query to fetch the book data for the current page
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

    // Combining search parameters with limit and offset
    // Using the spread operator to keep things cleaner.
    // The spread operator expands the queryParams array into it's individual elements.
    const booksParams = [...queryParams, limit, offset];
    // Using the booksQuery and booksParams to query from the database.
    const booksResult = await pool.query(booksQuery, booksParams);

    // Using the buildPaginationResponse helper function.
    const response = buildPaginationResponse(
      booksResult.rows,
      totalItems,
      CurrentPage,
      limit
    );

    // Sending the response as JSON.
    res.json(response);
  } catch (error) {
    // Logging the full error to the server console.
    console.error("Error fetching books:", error);
    // Sending a generic 500 error to the client.
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
};

export const getBookByISBN = async (req, res) => {
  try {
    // Get the isbn from the request route parameter.
    const { isbn } = req.params;

    // Validating that ISBN is there and not whitespace
    if (!isbn || isbn.trim().length === 0) {
      return res.status(400).json({ error: "ISBN not found" });
    }

    // SQL query to select all book columns for the given ISBN.
    const query = `
        SELECT
            isbn, book_title, book_author, year_of_publication,
            publisher, image_url_s, image_url_m, image_url_l, created_at
        FROM books
        WHERE isbn = $1
    `;

    // Using the query and the trimmed ISBN as paramater to query from the database.
    const result = await pool.query(query, [isbn.trim()]);

    // If no rows are returned, it means the book does not exist, returning a error message and status code 404.
    if (result.rows.length === 0) {
        return res.status(404).json({ error: "Book not found" });
    }
    
    // Sending the first row as JSON response (only one needed, since ISBN is unique).
    res.json(result.rows[0]);
  } catch (error) {
    // Logging the full error to the server console.
    console.error("Error fetching book:", error);
    // Sending a generic 500 error to the client.
    res.status(500).json({
        error: "Internal server error",
        message: error.message,
    })
  }
};
