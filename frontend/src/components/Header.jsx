import { Link} from "react-router";

import { useState, useEffect } from "react"
import ColorModeSwitcher from "./colorModeSwitcher";

const Header = () => {
    const [isLoggedIn, setLoggedIn] = useState(false);
    return (
        <header className="border-b text-black dark:text-white bg-white dark:bg-black border-black dark:border-white ">
            <div className="p-4">
                <div className="flex items-center justify-between">
                    <Link to="/">
                        <div className="text-3xl font-bold">The Librarium</div>
                    </Link>

                    <ColorModeSwitcher />
                        
                    <div className="flex items-center gap-2">
                        {!isLoggedIn &&
                            <div className="flex gap-2">
                                <Link to="/sign-in">
                                    <div className="text-2xl">
                                        Sign In
                                    </div>
                                </Link>
                                <Link to="/sign-up">
                                    <div className="text-2xl">
                                        Sign Up
                                    </div>
                                </Link>
                            </div>
                        }

                        {!isLoggedIn && 
                            <Link to="/dashboard">
                                DASHBOARD
                            </Link>
                        }   
                    </div>
                </div>
            </div>
        </header>
    )

        
}

export default Header;