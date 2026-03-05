import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from "react-i18next";

const SignUpComponent = () => {
  const { t } = useTranslation(); 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const { login } = useAuth();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError(t('signUp_errorPasswordsDoNotMatch'));
      return;
    }

    if (password.length < 6) {
      setError(t('signUp_errorPasswordMinLength'));
    }

    if (username.length < 3) {
      setError(t('signUp_errorUsernameMinLength'));
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setSuccess(t('signUp_successAccountCreated'));

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        if (login) {
          login(data.token, data.user);
        }

        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      } else {
        setTimeout(() => {
          navigate("/sign-in");
        }, 1500);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">{t('signUp_title')}</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded">
          {t('errorLabel')} {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 rounded">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block mb-2">{t('signUp_usernameLabel')}</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            placeholder={t('signUp_usernamePlaceholder')}
            required
            minLength="3"
            maxLength="20"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {t('signUp_usernameHelper')}
          </p>
        </div>

        <div className="mb-4">
          <label className="block mb-2">{t('signUp_passwordLabel')}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            placeholder={t('signUp_passwordPlaceholder')}
            required
            minLength="6"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {t('signUp_passwordHelper')}
          </p>
        </div>

        <div className="mb-6">
          <label className="block mb-2">{t('signUp_confirmPasswordLabel')}</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            placeholder={t('signUp_confirmPasswordPlaceholder')}
            required
            minLength="6"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white hover:dark:bg-gray-900 hover:bg-gray-100 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? t('signUp_creatingAccountButton') : t('signUp_signUpButton')}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-300 dark:border-gray-700">
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          {t('signUp_agreementText')}
        </p>
      </div>

      <p className="mt-4 text-center">
        {t('signUp_alreadyHaveAccount')}{" "}
        <Link
          to="/sign-in"
          className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
        >
          {t('signUp_loginHere')}
        </Link>
      </p>
    </div>
  );
};

export default SignUpComponent;