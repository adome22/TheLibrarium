import pool from "../config/db.js";
import {
  buildPagination,
  buildPaginationResponse,
} from "../utils/pagination.js";

export const getUserBooks = async (req, res) => {
  try {
    // Get the search query (q) parameter from the request URL.
    const { q } = req.query;
    // Get the user ID from the authentication request
    const userId = req.user.userId;

    // Calling buildPagination to parse and validate page and limit from query params.
    const { 
      limit, 
      offset, 
      page: CurrentPage 
    } = buildPagination(req.query.page,req.query.limit);

    // Initializing search arrays and params for WHERE clause and parameter values
    const searchConditions = [];
    const queryParams = [userId]; // starting with userId as the first parameter ($1)

    // filtering by the current user
    searchConditions.push(`ub.user_id = $1`);

    // If q is provided
    if (q) {
      // Pushing matching columns to search conditions array. 
      // ILIKE is for case-insensitive matching.
      // LIKE is sufficient enough for numbers, since there is no casing.
      // ::TEXT changes the number to text to allow LIKE search on numbers.
      // PostgreSQL's full-text search via search_vector and plainto_tsquery, for more advanced matching
      // QueryParams.length + 1 is used, because the user id is in the search conditions array.
      searchConditions.push(`
        (b.book_title ILIKE $${queryParams.length + 1} OR
        b.book_author ILIKE $${queryParams.length + 1} OR
        b.publisher ILIKE $${queryParams.length + 1} OR
        b.isbn LIKE $${queryParams.length + 1} OR
        b.year_of_publication::TEXT LIKE $${queryParams.length + 1} OR
        b.search_vector @@ plainto_tsquery('english', $${queryParams.length + 1
        }))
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
    const countQuery = `
      SELECT COUNT(*) 
      FROM user_books ub
      JOIN books b ON ub.book_isbn = b.isbn
      ${whereClause}
    `;
    // Using the countQuery and queryParams to query from the database.
    const countResult = await pool.query(countQuery, queryParams);
    // Parsing the countResult rows count as integer, defaulting to 0.
    const totalItems = parseInt(countResult.rows[0].count, 10);


    // Query to fetch the book data for the current page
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

    // Combining search parameters with limit and offset
    // Using the spread operator to keep things cleaner.
    // The spread operator expands the queryParams array into it's individual elements.
    const booksParams = [...queryParams, limit, offset];
    // Using the booksQuery and booksParams to query from the database.
    const booksResult = await pool.query(userBooksQuery, booksParams);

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
    console.error("Error in getUserBooks:", error);
    // Sending a generic 500 error to the client.
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
};

export const getUserBookByISBN = async (req, res) => {
  try {
    // Get the isbn from the request route parameter.
    const { isbn } = req.params;
    // Get the authenticated user's ID
    const userId = req.user.userId;

    // Query the user_books table using user ID and book ISBN.
    const result = await pool.query(
      `SELECT ub.id, ub.added_at 
       FROM user_books ub 
       WHERE ub.user_id = $1 AND ub.book_isbn = $2`,
      [userId, isbn]
    );

    // Return a response indicating, if the user has a book.
    res.json({
      hasBook: result.rows.length > 0, // true, if it exists in the collection
      book: result.rows[0] || null, // displays book data or null, if not found
    });
  } catch (error) {
    // Sending a generic error to the client.
    res.status(500).json({ error: "Internal server error" });
  }
};

export const addUserBook = async (req, res) => {
  try {
    // Get the isbn from the request route parameter.
    const { isbn } = req.params;
    // Get the authenticated user's ID
    const userId = req.user.userId;

    // Check if the book exists (books)
    const bookCheck = await pool.query(
      `SELECT isbn FROM books WHERE isbn = $1`,
      [isbn]
    );

    // If the book is not found in the database, an error with a status code 404 will be sent.
    if (bookCheck.rows.length === 0) {
      return res.status(404).json({ error: "Book is not found in the database" });
    }

    // Checking if user has the book already
    const existingBook = await pool.query(
      `SELECT id FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    );

    // Checking if the book exists already exists in the user's collection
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

    // Sending a 201 status to implicate success.
    res.status(201).json({
      message: "Book added successfully",
      book: result.rows[0]
    });

  } catch (error) {
    // Logging the full error to the server console.
    console.error("Error in addUserBook", error);
    // Sending a generic 500 error to the client.
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    })
  }
}

export const deleteUserBook = async (req, res) => {
  try {
    // Get the isbn from the request route parameter.
    const { isbn } = req.params;
    // Get the authenticated user's ID
    const userId = req.user.userId;

    // Check if user has the book already
    const existingBook = await pool.query(
      `SELECT id FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    );

    // Checking if the book is not in collection
    if (existingBook.rows.length === 0) {
      return res.status(409).json({
        error: "Book not found in user's collection"
      });
    }
    // Deleting the book by isbn (and user id)
    await pool.query(
      `DELETE FROM user_books WHERE user_id = $1 AND book_isbn = $2`,
      [userId, isbn]
    )

    // Sending a 200 status to implicate success.
    res.status(200).json({
      message: "Book removed successfully",
      isbn: isbn
    });
  } catch (error) {
    // Logging the full error to the server console.
    console.error("Error in deleteUserBook", error);
    // Sending a generic 500 error to the client
    res.status(500).json({
      error: "Internal server error",
      message: error.message
    })
  }
}