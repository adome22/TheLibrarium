import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";
import { PaginationComp } from "../components/PaginationComp";

const BookList = () => {
  const { t } = useTranslation();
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
    setCurrentPage(page);

    try {
      const baseUrl = `${API_URL}/api/books`;
      const params = new URLSearchParams({ page: page.toString(), limit: '10' });
      if (searchQuery) params.append('q', searchQuery);

      const response = await fetch(`${baseUrl}?${params.toString()}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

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
    navigate(`/book/${encodeURIComponent(book.isbn)}`);
  };

  useEffect(() => {
    fetchBooks();
  }, []);


  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 mx-5">{t('bookList_heading')}</h1>
      <div className="flex mx-5 flex-col sm:flex-row items-center justify-between mb-8 gap-5">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </div>
      {pagination?.total_pages > 1 && (
        <div className="ml-5 mb-5">
          <PaginationComp
            currentPage={currentPage}
            totalPages={pagination.total_pages}
            onPageChange={handlePageChange}
            ariaLabel={t('pagination_nav_top')}
          />
        </div>
        )}

      {error && (
        <div role="alert" className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {t('errorLabel')} {error}
        </div>
      )}

      {pagination && (
        <div aria-live="polite" className="ml-6 text-gray-600 dark:text-gray-400">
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
      <div className="flex flex-col items-center">
        {books.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ">
              {books.map((book) => (
                <BookCard key={book.isbn} book={book} onClick={handleBookClick} />
              ))}
            </div>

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

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin text-blue-600 rounded-full h-12 w-12 border-b-2"></div>
            <p className="mt-4 text-gray-500">{t('bookList_loadingSearching')}</p>
          </div>
        )}
      </div>
      {pagination?.total_pages > 1 && (
        <div className="ml-5">
          <PaginationComp
            currentPage={currentPage}
            totalPages={pagination.total_pages}
            onPageChange={handlePageChange}
            ariaLabel={t('pagination_nav_bottom')}
          />
        </div>
      )}
    </div>

  );
};

export default BookList;