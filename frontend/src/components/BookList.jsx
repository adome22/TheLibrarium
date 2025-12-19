import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import { PaginationComp } from "../components/PaginationComp";
import { useState, useEffect} from "react";
import { useNavigate } from "react-router";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); 

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const navigate = useNavigate();

  const fetchBooks = async (searchQuery = '', page = 1) => {
    setLoading(true);
    setError(null);
    setCurrentPage(page); // Update current page when fetching
    
    try {
      const baseUrl = `${API_URL}/api/books`;
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '10'
      });
      
      if (searchQuery) {
        params.append('q', searchQuery);
      }

      const url = `${baseUrl}?${params.toString()}`;

      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const book = await response.json();
      
      setBooks(book.data || []);
      setPagination(book.pagination || null);
      
    } catch (err) {
      setError(err.message);
      console.error('Error fetching books:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchQuery) => {
    setSearchTerm(searchQuery);
    setCurrentPage(1);
    fetchBooks(searchQuery, 1);
  };

  const handlePageChange = (page) => {
    fetchBooks(searchTerm, page);
    // Scroll to top when changing pages for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = (book) => {
    navigate(`/book/${encodeURIComponent(book.isbn)}`);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex mx-5 items-center justify-between mb-8">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
        {pagination && pagination.total_pages > 1 && (
            <div className="">
              <PaginationComp 
                currentPage={currentPage}
                totalPages={pagination.total_pages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Error: {error}
        </div>
      )}

      {pagination && (
        <div className="mb-4 mx-6 text-gray-600 dark:text-gray-400">
          Showing {(pagination.current_page - 1) * pagination.limit + 1} to {Math.min(pagination.current_page * pagination.limit, pagination.total_items)} of {pagination.total_items} books
          {searchTerm && ` for "${searchTerm}"`}
        </div>
      )}
      
      
      {books.length > 0 ? (
        <div className="">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book) => (
              <BookCard 
                key={book.isbn} 
                book={book} 
                onClick={handleBookClick}
              />
            ))}
          </div>

          
          {pagination && pagination.total_pages > 1 && (
            <div className="ml-5">
              <PaginationComp 
                currentPage={currentPage}
                totalPages={pagination.total_pages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </div>
      ) : (
        !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchTerm 
                ? `No books found for "${searchTerm}"`
                : 'No books available'
              }
            </p>
          </div>
        )
      )}

      {loading && books.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin text-blue-600 rounded-full h-12 w-12 border-b-2"></div>
          <p className="mt-4 text-gray-500">Searching books...</p>
        </div>
      )}
    </div>
  );
};

export default BookList;