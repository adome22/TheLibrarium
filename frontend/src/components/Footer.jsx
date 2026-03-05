import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="w-full mx-auto max-w-screen-xl p-6 md:flex md:items-center md:justify-between">
        <span className="text-sm text-body sm:text-center">
          {t('copyright', { year: currentYear, company: t('companyName') })}
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
          <li>
            <a href="/privacy-policy" className="hover:underline me-4 md:me-6">{t('privacyPolicy')}</a>
          </li>
          
          <li>
            <a href="#" className="hover:underline me-4 md:me-6">{t('contact')}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;