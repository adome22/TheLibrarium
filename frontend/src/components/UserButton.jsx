import { useUser, useStackApp } from "@stackframe/react";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "next-themes";

const UserButton = () => {
  const user = useUser();
  const stackApp = useStackApp();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { theme, setTheme } = useTheme();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const handleSignOut = async () => {
    await stackApp.signOut();
    navigate("/");
    setIsDropdownOpen(false);
  };

  const menuItems = [
    {
      label: "Dashboard",
      onClick: () => {
        navigate("/dashboard");
        setIsDropdownOpen(false);
      },
      icon: (
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      label: "Settings",
      onClick: () => {
        navigate("/dashboard?tab=settings");
        setIsDropdownOpen(false);
      },
      icon: (
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      label: "Change theme",
      onClick: () => {
        setTheme(theme === "light" ? "dark" : "light");
      },
      icon: (
        <svg
        className="w-4 h-4 mr-2"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="size-6"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
          />
        </svg>
      ),
    },
    {
      label: "Sign out",
      onClick: handleSignOut,
      icon: (
        <svg
          className="w-4 h-4 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
      ),
    },
  ];

  // Get user initials for fallback avatar
  const getInitials = () => {
    if (user?.displayName) {
      return user.displayName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return "U";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Dropdown toggle button */}
      <button
        id="dropdownDefaultButton"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="inline-flex items-center justify-center  box-border border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white dark:hover:bg-gray-900 hover:bg-gray-100 shadow-xs font-medium leading-5 rounded-full text-sm px-4 py-2.5 focus:outline-none"
        type="button"
      >
        {/* User avatar or initials */}
        <div className="flex items-center">
          {user.profileImageUrl ? (
            <img
              className="w-6 h-6 rounded-full mr-2  text-black dark:text-white bg-white dark:bg-black"
              src={user.profileImageUrl}
              alt={user.displayName || "User"}
              onError={(e) => {
                // Fallback to initials if image fails
                e.target.style.display = "none";
              }}
            />
          ) : null}

          {/* Show avatar image or initials */}
          {!user.profileImageUrl && (
            <div className="w-6 h-6 rounded-full text-black dark:text-white bg-white dark:bg-black border-black dark:border-white flex items-center justify-center font-semibold text-xs mr-2">
              {getInitials()}
            </div>
          )}

          <span className="truncate max-w-20">
            {user.displayName?.split(" ")[0] || "User"}
          </span>
        </div>

        {/* Dropdown icon */}
        <svg
          className={`w-4 h-4 ms-1.5 -me-0.5 transition-transform ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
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
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 9-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown menu */}
      <div
        id="dropdown"
        className={`z-100 ${
          isDropdownOpen ? "" : "hidden"
        } absolute mt-5 -right-2 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-base shadow-lg w-44`}
      >
        <ul
          className="p-2 text-sm text-body font-medium"
          aria-labelledby="dropdownDefaultButton"
        >
          {/* Optional: User info at the top of dropdown */}
          <li className="px-2 py-1 mb-1 border-b border-default-medium">
            <div className="text-xs text-black dark:text-white bg-white dark:bg-black truncate">
              {user.primaryEmail}
            </div>
          </li>

          {/* Menu items */}
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={item.onClick}
                className="inline-flex items-center w-full p-2 text-black dark:text-white bg-white dark:bg-black dark:hover:bg-gray-900 hover:bg-gray-100 rounded text-left"
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UserButton;
