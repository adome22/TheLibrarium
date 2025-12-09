import { useUser } from "@stackframe/react"
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    const user = useUser();


    if (!user) {
        return <Navigate to="/sign-in" />
    }

    return children;
}