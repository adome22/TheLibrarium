import { useNavigate } from "react-router";
import { useAuth } from '../context/AuthContext';
import { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu } from "lucide-react";

const UserDropdown = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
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
        aria-label={t('userDropdown_openMenu')} 
        className="flex items-center justify-center w-10 h-10 rounded-lg cursor-pointer "
        aria-expanded={isDropdownOpen}
        aria-haspopup="true"
      >
        <Menu />
      </button>


      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          aria-label={t('userDropdown_menuLabel')}
          className="absolute z-100 right-0 top-20 w-48 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white border rounded-lg shadow-lg"
        >
          <div className="px-4 py-3 border-b  border-default-medium text-sm text-heading">
            <div className="font-bold">{user.username}</div>
          </div>
          <ul className="text-sm text-body font-medium">
            <li>
              <a
                href="/dashboard"
                role="menuitem"
                onClick={() => setIsDropdownOpen(false)}
                className="block w-full py-4 pl-4 dark:hover:bg-slate-800 border-b hover:bg-gray-200 transition-colors"
              >
                {t('dashboard')}
              </a>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="block w-full text-left p-4 pl-4 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-red-600 hover: rounded-b-lg transition-colors"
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