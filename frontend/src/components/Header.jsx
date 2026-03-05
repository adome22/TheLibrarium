import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import UserDropdown from "./UserDropdown";
import LanguageSwitcher from "./LanguageSwitcher";  // <-- import
import { useTranslation } from "react-i18next";     // <-- import

const Header = () => {
  const { user, isLoggedIn } = useAuth();
  const { t } = useTranslation();                    // <-- use hook
  const loggedIn = isLoggedIn() && user;

  return (
    <header className="border-b text-black dark:text-white bg-white dark:bg-black border-black dark:border-white">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <Link to="/">
            <div className="text-3xl font-bold">TheLibrarium</div>
          </Link>

          <div className="flex items-center gap-4">   {/* added gap */}
            <LanguageSwitcher />                       {/* placed before auth buttons */}
            <div className="flex gap-2">
              {loggedIn ? (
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