import { Link } from "react-router";

import { useAuth } from "../hooks/useAuth";

import UserDropdown from "./UserDropdown";

const Header = () => {
  const { user, isLoggedIn } = useAuth();
 

  const loggedIn = isLoggedIn() && user;



  return (
    <header className="border-b text-black dark:text-white bg-white dark:bg-black border-black dark:border-white ">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <Link to="/">
            <div className="text-3xl font-bold">The Librarium</div>
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex gap-2">
              {loggedIn ? (
                <UserDropdown />
              ) : (
                <div className="flex gap-2">
                  <Link to="/sign-in">
                    <div className="text-2xl">Sign In</div>
                  </Link>
                  <Link to="/sign-up">
                    <div className="text-2xl">Sign Up</div>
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
