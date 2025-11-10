import { Link } from "react-router";
import { CircleUser } from "lucide-react"
import { useState, useEffect } from "react"


const Header = () => {
    const [isLoggedIn, setLoggedIn] = useState(false);
    return (
        <header className="border-b bg-black text-white">
            <div className="p-4">
                <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold">The Librarium</div>
                    <div className="flex items-center gap-2">
                        {!isLoggedIn &&
                            <div className="flex gap-2">
                                <Link to="/signin">
                                    <div className="text-2xl">
                                        Sign In
                                    </div>
                                </Link>
                                <Link to="/register">
                                    <div className="text-2xl">
                                        Register
                                    </div>
                                </Link>
                            </div>
                        }

                        {isLoggedIn && <CircleUser className="size-9" /> }


                    </div>
                </div>
            </div>
        </header>
    )

        
}

export default Header;