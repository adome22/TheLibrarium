import { StackProvider } from "@stackframe/react";
import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { stackClientApp } from "./stack";

import HomePage from "./pages/HomePage";
import SignInPage from "./pages/SignInPage";
import RegisterPage from "./pages/RegisterPage";
import AccountPage from "./pages/AccountPage";
import SingleBookPage from "./pages/SingleBookPage";
import Providers from "./components/providers";
import ProtectedRoute from "./components/ProtectedRoute";
import OAuthCallbackPage from "./pages/OAuthCallbackPage";

export default function App() {
  return (
    <Providers>
      <Suspense fallback={<div>Loading...</div>}>
        <StackProvider app={stackClientApp}>
          <Routes>
            <Route path="/oauth" element={<OAuthCallbackPage />} />
            <Route path="/" element={<HomePage />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<RegisterPage />} />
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
        </StackProvider>
      </Suspense>
    </Providers>
  );
}
