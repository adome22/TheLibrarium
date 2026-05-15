"use client";
import { useTranslation } from "react-i18next";


export function PaginationComp({ currentPage = 1, totalPages = 99, onPageChange, ariaLabel}) {
  const { t } = useTranslation();

  const AriaLabelVal = ariaLabel || t("pagination_nav");

  const handlePrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <nav aria-label={ariaLabel}>
      <div className="inline-flex rounded-base shadow-xs -space-x-px" role="group">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="inline-flex items-center justify-center text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-l-lg box-border border hover:text-heading leading-5 w-9 h-9 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={t('pagination_previous')}
        >
          <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7"/>
          </svg>
        </button>

        <button
          type="button"
          className="inline-flex shrink-0 text-sm items-center justify-center text-black dark:text-white bg-white dark:bg-black border-black dark:border-white box-border border leading-5 px-3 h-9 focus:outline-none"
          aria-current="page"
        >
          {t('pagination_pageInfo', { current: currentPage, total: totalPages })}
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="inline-flex items-center justify-center text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-r-lg box-border border hover:text-heading leading-5 w-9 h-9 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={t('pagination_next')}
        >
          <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7"/>
          </svg>
        </button>
      </div>
    </nav>
  );
}