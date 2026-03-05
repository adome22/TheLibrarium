import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useTranslation } from "react-i18next";   // <-- add

const SettingsComponent = () => {
  const { t } = useTranslation();                  // <-- add
  const { user, setUser } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState({ username: false, password: false });
  const [message, setMessage] = useState({ type: "", text: "" });

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleUsernameChange = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setMessage({ type: "error", text: t('settings_errorUsernameEmpty') });
      return;
    }

    setLoading({ ...loading, username: true });
    setMessage({ type: "", text: "" });

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_URL}/api/user/username`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: t('settings_successUsername') });
        setUser({ ...user, username });
      } else {
        setMessage({
          type: "error",
          text: data.message || t('settings_errorUsernameUpdate'),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: t('settings_networkError') });
    } finally {
      setLoading({ ...loading, username: false });
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!password.trim()) {
      setMessage({ type: "error", text: t('settings_errorPasswordEmpty') });
      return;
    }

    if (password !== confirmPassword) {
      setMessage({ type: "error", text: t('settings_errorPasswordsDoNotMatch') });
      return;
    }

    if (password.length < 6) {
      setMessage({ type: "error", text: t('settings_errorPasswordMinLength') });
      return;
    }

    setLoading({ ...loading, password: true });
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch(`${API_URL}/api/user/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: t('settings_successPassword') });
        setPassword("");
        setConfirmPassword("");
      } else {
        setMessage({
          type: "error",
          text: data.message || t('settings_errorPasswordUpdate'),
        });
      }
    } catch (error) {
      setMessage({ type: "error", text: t('settings_networkError') });
    } finally {
      setLoading({ ...loading, password: false });
    }
  };

  return (
    <div className="m-10">
      {message.text && (
        <div
          className={`mb-4 p-3 rounded-md ${
            message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}
      <div className="grid gap-6">
        <div>
          <label
            htmlFor="userNameInput"
            className="block mb-2.5 text-xl font-bold text-black dark:text-white"
          >
            {t('settings_usernameTitle')}
          </label>
          <div className="flex max-w-md">
            <input
              type="text"
              id="userNameInput"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black placeholder:text-gray-600 text-heading text-sm rounded-l block flex-1 px-3 py-2.5 shadow-xs"
              placeholder={t('settings_usernamePlaceholder')}
              required
            />
          </div>
          <p className="mt-1 text-sm text-gray-400">
            {t('settings_currentUsername', { username: user?.username })}
          </p>
          <button
            type="button"
            onClick={handleUsernameChange}
            disabled={loading.username}
            className="text-black bg-white dark:bg-black dark:text-white border hover:bg-gray-200 dark:hover:bg-gray-900 mt-3 active:ring-1 focus:ring-neutral-tertiary-soft shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading.username ? t('settings_changingButton') : t('settings_changeButton')}
          </button>
        </div>
        <div>
          <label
            htmlFor="passwordInput"
            className="block mb-2.5 text-xl font-bold text-black dark:text-white"
          >
            {t('settings_passwordTitle')}
          </label>
          <div className="grid gap-3 max-w-md">
            <div className="flex">
              <input
                type="password"
                id="passwordInput"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black placeholder:text-gray-600 text-sm rounded block flex-1 px-3 py-2.5 shadow-xs"
                placeholder={t('settings_passwordPlaceholder')}
                required
              />
            </div>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black text-sm rounded block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-600"
              placeholder={t('settings_confirmPasswordPlaceholder')}
              required
            />
          </div>
          <button
            type="button"
            onClick={handlePasswordChange}
            disabled={loading.password}
            className="text-black bg-white dark:bg-black dark:text-white border hover:bg-gray-200 dark:hover:bg-gray-900 mt-3 shadow-xs font-medium leading-5 rounded text-sm px-4 py-2.5 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading.password ? t('settings_changingButton') : t('settings_changeButton')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsComponent;