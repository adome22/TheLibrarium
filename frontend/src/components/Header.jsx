import { Link } from "react-router";
import { useAuth } from '../context/AuthContext';
import UserDropdown from "./UserDropdown";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { useTheme } from "next-themes";
import { Classic } from "@theme-toggles/react";
import "@theme-toggles/react/styles/classic.css";

const Header = () => {
  const { isLoggedIn, loading } = useAuth();
  const { t } = useTranslation();
  const { theme, setTheme} = useTheme();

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

          <div className="flex items-center justify-center gap-4">
              <a
                onClick={() => {
                  setTheme(theme === "light" ? "dark" : "light");
                }}
                className="block p-2 transition-colors"
              >
                <Classic className="flex rounded-full p-2 " />
              </a>
              <LanguageSwitcher />
            <div className="flex gap-2">
              {isLoggedIn ? (
                <UserDropdown />
              ) : (
                <div className="flex gap-2">
                  <Link to="/sign-in" className="font-bold px-4 py-2 rounded-lg border text-black border-black dark:text-white dark:border-white hover:bg-gray-200 dark:hover:bg-gray-600">
                       {t('signIn')}
                  </Link>
                  <Link to="/sign-up" className="font-bold px-4 py-2 rounded-lg border text-black border-black dark:text-white dark:border-white hover:bg-gray-200 dark:hover:bg-gray-600">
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