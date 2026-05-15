import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="w-full mx-auto max-w-7xl p-6 md:flex md:items-center md:justify-between">
        <span className="text-sm text-body sm:text-center">
          {t('copyright', { year: currentYear, company: t('companyName') })}
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
          <li>
            <a href="/privacy-policy" className="hover:underline me-4 md:me-6">{t('privacyPolicy')}</a>
          </li>

          <li>
            <a href="/cookie-policy" className="hover:underline me-4 md:me-6">{t('cookiePolicy')}</a>
          </li>
          
          <li>
            <a href="/terms-of-service" className="hover:underline me-4 md:me-6">{t('termsOfService')}</a>
          </li>

          <li>
            <a href="/contact" className="hover:underline me-4 md:me-6">{t('contact')}</a>
          </li>
        
         
        </ul>
      </div>
    </footer>
  );
};

export default Footer;