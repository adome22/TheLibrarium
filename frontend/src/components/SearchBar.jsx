import { useState } from 'react';
import { useTranslation } from "react-i18next";   // <-- add

const SearchBar = ({ onSearch, isLoading = false }) => {
  const { t } = useTranslation();                  // <-- add
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="w-100">
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="search"
          className="mb-2 text-sm font-medium text-black dark:text-white bg-white dark:bg-black border-black dark:border-white sr-only"
        >
          {t('searchBar_label')}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-body"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24" 
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="search"
            id="search"
            name="search"
            value={searchTerm}
            onChange={handleChange}
            className="block w-full p-3 ps-9 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white text-sm rounded-lg focus:ring-white focus:ring-1 focus:border-white shadow-xs placeholder:text-body"
            placeholder={t('searchBar_placeholder')}
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute end-1.5 bottom-1.5 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white hover:bg-gray-800 box-border border shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? t('searchBar_searchingButton') : t('searchBar_searchButton')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;