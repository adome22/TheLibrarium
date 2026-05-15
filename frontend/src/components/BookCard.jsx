import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const BookCard = ({ book, onClick }) => {
  const { t } = useTranslation();
  const imageUrls = [book.image_url_l, "files/book-cover-placeholder.svg"].filter(Boolean);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentUrl, setCurrentUrl] = useState(imageUrls[0]);

  useEffect(() => {
    setCurrentUrl(imageUrls[0]);
    setCurrentImageIndex(0);
  }, [book]);

  const handleImageLoad = (e) => {
    const img = e.target;
    if (img.naturalWidth === 1 && img.naturalHeight === 1) {
      const nextIndex = currentImageIndex + 1;
      if (nextIndex < imageUrls.length) {
        setCurrentImageIndex(nextIndex);
        setCurrentUrl(imageUrls[nextIndex]);
      }
    }
  };

  const handleClick = () => {
    if (onClick) onClick(book);
  };

  return (
    <article
      className="max-w-100 border border-black dark:border-white rounded-lg mx-5 my-10 hover:scale-105 duration-300 cursor-pointer shadow-lg shadow-[rgba(0,0,15)0.5]"
      onClick={handleClick}
    >
      
      <div className="h-64 overflow-hidden rounded-t-lg">
        <img
          className="w-full h-full object-cover opacity-80"
          src={currentUrl}
          alt={t('bookCard_coverAlt', { title: book.book_title })}
          onLoad={handleImageLoad}
        />
      </div>

      <div className="p-4">
        <h2 className="mb-2 text-lg font-bold tracking-tight text-gray-900 dark:text-white line-clamp-2">
          {book.book_title}
        </h2>
        <p className="font-normal text-gray-700 dark:text-gray-400 mb-1">
          {book.book_author || t('bookCard_unknownAuthor')}
        </p>
        <p className="font-normal text-gray-600 dark:text-gray-500 text-sm">
          {book.year_of_publication || t('bookCard_unknownYear')}
        </p>
        {book.publisher && (
          <p className="font-normal text-gray-500 dark:text-gray-400 text-xs mt-1 line-clamp-1">
            {book.publisher}
          </p>
        )}
      </div>
    </article>
  );
};

export default BookCard;