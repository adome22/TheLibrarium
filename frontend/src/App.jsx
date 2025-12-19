
import { Suspense } from "react";
import { Route, Routes} from "react-router-dom";
import Providers from "./components/providers";

import HomePage from "./pages/HomePage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import AccountPage from "./pages/AccountPage";
import SingleBookPage from "./pages/SingleBookPage";
import ProtectedRoute from "./components/ProtectedRoute";


export default function App() {
  return (
    <Providers>
      <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<RegisterPage />} />
            <Route path="/" element={<HomePage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <AccountPage />
                </ProtectedRoute>
              }
            />
            <Route path="/book/:isbn" element={<SingleBookPage />} />
          </Routes>
      </Suspense>
    </Providers>
  );
}
