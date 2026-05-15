import { Suspense } from "react";
import { Route, Routes, Navigate} from "react-router-dom";
import Providers from "./components/providers";

import HomePage from "./pages/HomePage";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import AccountPage from "./pages/AccountPage";
import SingleBookPage from "./pages/SingleBookPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ContactPage from "./pages/ContactPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import CookiePolicyPage from "./pages/CookiePolicyPage";

export default function App() {
  
  return (
    <Providers>
      <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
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
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage /> } /> 
          </Routes>
      </Suspense>
    </Providers>
  );
}
