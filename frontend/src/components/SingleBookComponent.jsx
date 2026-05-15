import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

const SingleBookComponent = ({
  book,
  isUserBookPage = false,
  onAddBook,
  onRemoveBook,
  hasBook,
  isCheckingBookStatus,
  isAddingBook,
  isRemovingBook,
  isLoggedIn
}) => {
  const { t } = useTranslation();
  const placeholder = "/files/book-cover-placeholder.svg";
  const [imageSrc, setImageSrc] = useState(book?.image_url_l || placeholder);
  
  const handleImageLoad = (e) => {
    const img = e.target;
    // if image is 1x1 pixels, change to placeholder
    if (img.naturalWidth === 1 && img.naturalHeight === 1) {
      setImageSrc(placeholder);
    }
  };

  const handleImageError = () => {
    setImageSrc(placeholder);
  };

  if (!book) return null;

  return (
    <div className="flex flex-col border rounded-lg shadow-lg w-fit">
      <div className="flex flex-col items-center m-5">
        <div className="m-5">
          <img
            src={imageSrc}
            alt={book.book_title ? `${t('bookCoverAlt')} ${book.book_title}` : t('bookCoverPlaceholder')}
            className="rounded-lg shadow-md max-h-125 min-h-100"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        </div>

        <div className="text-black dark:text-white mx-15 mb-5">
          <h1 className="text-3xl font-bold mb-4">{book.book_title}</h1>

          <div className="space-y-3">
            <p className="text-lg">
              <strong>{t('singleBook_authorLabel')}:</strong> {book.book_author || "Unknown"}
            </p>

            <p className="text-lg">
              <strong>{t('singleBook_publicationYearLabel')}:</strong>{" "}
              {book.year_of_publication || "Unknown"}
            </p>

            {book.publisher && (
              <p className="text-lg">
                <strong>{t('singleBook_publisherLabel')}:</strong> {book.publisher}
              </p>
            )}

            <p className="text-lg">
              <strong>{t('singleBook_isbnLabel')}:</strong> {book.isbn || book.book_isbn}
            </p>

            {book.added_at && isUserBookPage && (
              <p className="text-lg">
                <strong>{t('singleBook_addedToCollectionLabel')}:</strong>{" "}
                {new Date(book.added_at).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <div className="mb-5">
          {(onAddBook || onRemoveBook || !isLoggedIn) && (
            <div className="border-gray-300 dark:border-gray-700">
              {!isLoggedIn ? (

                <div className="flex flex-col gap-4 px-15">
                    <div className="font-bold">
                      {t('singleBook_signInText')}
                    </div>
                    <Link to="/sign-in" className="text-center px-4 py-2 rounded-lg border text-black border-black dark:text-white dark:border-white hover:bg-gray-200 dark:hover:bg-gray-600">
                      {t('signIn')}
                    </Link>
                </div>
              ) : isCheckingBookStatus ? (
                <div className="text-center py-4">
                  <p className="text-gray-500 dark:text-gray-400">
                    {t('singleBook_checkingStatus')}
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div
                    className={`px-4 py-2 rounded-lg ${hasBook
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                      }`}
                  >
                    {hasBook ? (
                      <div className="flex">
                        <Check aria-hidden="true" />
                        <span>{t('singleBook_inCollectionYes')}</span>
                      </div>
                    ) : (
                      <div className="flex">
                        <X aria-hidden="true" />
                        <span>{t('singleBook_inCollectionNo')}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                    {hasBook && onRemoveBook ? (
                      <button
                        onClick={onRemoveBook}
                        disabled={isRemovingBook}
                        className={`px-6 py-2 rounded-lg transition-colors ${isRemovingBook
                          ? "bg-red-300 dark:bg-red-700 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-700 dark:bg-red-800 dark:hover:bg-red-900 text-white"
                          }`}
                      >
                        {isRemovingBook
                          ? t('singleBook_removingButton')
                          : t('singleBook_removeButton')}
                      </button>
                    ) : onAddBook ? (
                      <button
                        onClick={onAddBook}
                        disabled={isAddingBook}
                        className={`px-6 py-2 rounded-lg transition-colors border ${isAddingBook
                          ? "bg-gray-200 dark:bg-gray-800 cursor-not-allowed"
                          : "bg-white border-black text-black dark:border-white hover:bg-gray-200 dark:bg-black dark:hover:bg-gray-900 dark:text-white"
                          }`}
                      >
                        {isAddingBook
                          ? t('singleBook_addingButton')
                          : t('singleBook_addButton')}
                      </button>
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleBookComponent;