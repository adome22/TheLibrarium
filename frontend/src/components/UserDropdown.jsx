import { useNavigate } from "react-router";
import { useAuth } from '../context/AuthContext';
import { useRef, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { Menu } from "lucide-react";

const UserDropdown = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/");
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        buttonRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  });

  if (!user) {
    return null;
  }

  return (
    <>
      <div className="flex justify-center items-center">
        <img
          src="https://placehold.net/avatar-2.png"
          alt={t('avatarAlt')}
          className="w-10 h-full rounded-full"
        />
        <div className="font-medium ml-2">{user.username}</div>
      </div>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleDropdown}
        className="flex items-center justify-center w-10 h-10 rounded-lg cursor-pointer "
        aria-expanded={isDropdownOpen}
        aria-haspopup="true"
      >
        <Menu />
      </button>


      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute z-100 right-0 top-18 w-48 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white border rounded-lg shadow-lg"
        >
          <div className="px-4 py-3 border-b border-default-medium text-sm text-heading">
            <div className="font-medium">{user.username}</div>
          </div>
          <ul className="p-2 text-sm text-body font-medium">
            <li>
              <a
                href="/dashboard"
                onClick={() => setIsDropdownOpen(false)}
                className="block w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-heading rounded-md transition-colors"
              >
                {t('dashboard')}
              </a>
            </li>
            <li>
              <a
                onClick={() => {
                  setTheme(theme === "light" ? "dark" : "light");
                }}
                className="block w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-md transition-colors"
              >
                {t('changeTheme')}
              </a>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="block w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-red-600 rounded-md transition-colors"
              >
                {t('signOut')}
              </button>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default UserDropdown;