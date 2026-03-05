import BookCard from "./BookCard";
import SearchBar from "./SearchBar";
import { PaginationComp } from "./PaginationComp";
import { useState, useEffect} from "react";
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";      // <-- added

const UserBookList = () => {
  const { t } = useTranslation();                     // <-- added
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { token, user, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchBooks = async (searchQuery = '', page = 1) => {
    if (!isLoggedIn() || !token) {
      setError(t('bookList_errorPleaseLogin'));       // <-- translated
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setCurrentPage(page);
    
    try {
      const baseUrl = `${API_URL}/api/user/books`;
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '9'
      });
      
      if (searchQuery) {
        params.append('q', searchQuery);
      }

      const url = `${baseUrl}?${params.toString()}`;
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (!response.ok) {
        if (response.status === 401) {
          setError(t('bookList_errorSessionExpired')); // <-- translated
        }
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = (book) => {
    navigate(`/book/${encodeURIComponent(book.book_isbn)}`);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="mx-auto px-4 py-8 w-4/5">
      <div className="mx-5 flex items-center justify-between mb-8">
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
          {t('common.error')}: {error}    {/* we haven't added common.error yet – see note below */}
        </div>
      )}

      {pagination && (
        <div className="mx-8 text-gray-600 dark:text-gray-400">
          {searchTerm
            ? t('bookList_showingInfoWithSearch', {
                start: (pagination.current_page - 1) * pagination.limit + 1,
                end: Math.min(pagination.current_page * pagination.limit, pagination.total_items),
                total: pagination.total_items,
                searchTerm
              })
            : t('bookList_showingInfo', {
                start: (pagination.current_page - 1) * pagination.limit + 1,
                end: Math.min(pagination.current_page * pagination.limit, pagination.total_items),
                total: pagination.total_items
              })
          }
        </div>
      )}

      {books.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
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
        </>
      ) : (
        !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchTerm 
                ? t('bookList_noBooksFound', { searchTerm })
                : t('bookList_noBooksAvailable')
              }
            </p>
          </div>
        )
      )}

      {loading && books.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand"></div>
          <p className="mt-4 text-gray-500">{t('bookList_loadingSearching')}</p>
        </div>
      )}
    </div>
  );
};

export default UserBookList;