import { Link } from "react-router";
import { useAuth } from '../context/AuthContext';
import UserDropdown from "./UserDropdown";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";


const Header = () => {
  const { isLoggedIn, loading } = useAuth();
  const { t } = useTranslation();

  if (loading) {
    return (
      <header className="border-b text-black dark:text-white bg-white dark:bg-black border-black dark:border-white">
        <div className="p-4">Loading...</div>
      </header>
    );
  }

  return (
    <header className="border-b text-black dark:text-white bg-white dark:bg-black border-black dark:border-white">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <Link to="/">
            <div className="flex items-center gap-5">
              <img className="size-10" src="../files/favicon-v2-modern.svg" />
              <div className="text-3xl font-bold hidden sm:block">TheLibrarium.</div>
            </div>
          </Link>

          <div className="flex items-center gap-4">
              <LanguageSwitcher />
            
            <div className="flex gap-2">
              {isLoggedIn ? (
                <UserDropdown />
              ) : (
                <div className="flex gap-2">
                  <Link to="/sign-in" className="text-2xl hover:text-gray-600 dark:hover:text-gray-300">
                    {t('signIn')}
                  </Link>
                  <Link to="/sign-up" className="text-2xl hover:text-gray-600 dark:hover:text-gray-300">
                    {t('signUp')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;