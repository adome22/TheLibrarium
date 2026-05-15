import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import { useAuth } from '../context/AuthContext';

const SignInComponent = () => {
  const { t } = useTranslation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(username, password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || t('signIn_errorLoginFailed'));
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">{t('signIn_title')}</h1>
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
          {t('errorLabel')} {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="signin-username" className="block mb-2">{t('signIn_usernameLabel')}</label>
          <input
            type="text"
            id="signin-username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="signin-password" className="block mb-2">{t('signIn_passwordLabel')}</label>
          <input
            type="password"
            id="signin-password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 border rounded text-black dark:text-white bg-white dark:bg-black border-black dark:border-white hover:dark:bg-gray-900 disabled:bg-gray-400"
        >
          {loading ? t('signIn_loggingInButton') : t('signIn_loginButton')}
        </button>
      </form>
      <p className="mt-4 text-center">
        {t('signIn_noAccount')}{' '}
        <Link to="/sign-up" className="text-blue-600 hover:underline">
          {t('signIn_registerHere')}
        </Link>
      </p>
    </div>
  );
}

export default SignInComponent;