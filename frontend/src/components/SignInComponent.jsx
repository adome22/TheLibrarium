import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";   // <-- add

const SignInComponent = () => {
  const { t } = useTranslation();                  // <-- add
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      navigate('/dashboard');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">{t('signIn_title')}</h2>
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {t('errorLabel')} {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block mb-2">{t('signIn_usernameLabel')}</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2">{t('signIn_passwordLabel')}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white hover:dark:bg-gray-900 disabled:bg-gray-400"
        >
          {loading ? t('signIn_loggingInButton') : t('signIn_loginButton')}
        </button>
      </form>
      <p className="mt-4 text-center">
        {t('signIn_noAccount')}{' '}
        <button 
          onClick={() => navigate('/sign-up')}
          className="text-blue-600 hover:underline"
        >
          {t('signIn_registerHere')}
        </button>
      </p>
    </div>
  );
}

export default SignInComponent;