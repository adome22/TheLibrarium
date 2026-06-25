import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const languageCodes = ['en', 'es', 'fr', 'de', 'it', 'pt', 'fi'];
const flags = {
  en: '🇬🇧',
  es: '🇪🇸',
  fr: '🇫🇷',
  de: '🇩🇪',
  it: '🇮🇹',
  pt: '🇵🇹',
  fi: '🇫🇮'
};


const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLanguageCode = i18n.language || 'en';
  const currentFlag = flags[currentLanguageCode] || flags.en;

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-2xl hover:text-gray-600 dark:hover:text-gray-300 transition"
        aria-label={t('languageSwitcher_buttonLabel', {
          language: t(`languageNames.${currentLanguageCode}`)
        })}
      >
        <span>{currentFlag}</span>
        <span className="text-sm font-medium uppercase">{currentLanguageCode}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-black border border-black dark:border-white rounded-lg shadow-lg z-50">
          {languageCodes.map((code) => (
            <button
              key={code}
              onClick={() => changeLanguage(code)}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2 first:rounded-t-lg last:rounded-b-lg  ${i18n.language === code ? 'bg-gray-100 dark:bg-gray-800 font-medium' : ''
                }`}
            >
              <span>{flags[code]}</span>
              <span>{t(`languageNames.${code}`)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;