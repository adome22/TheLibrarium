import { useState } from "react";
import { useAuth } from '../context/AuthContext';
import { useTranslation } from "react-i18next";

const SettingsComponent = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [username, setUsername] = useState(user?.username || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState({ username: false, password: false });
  const [message, setMessage] = useState({ type: "", text: "" });

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleUsernameChange = async (e) => {
    e.preventDefault();

    const trimmed_username = username.trim();

    if (!trimmed_username) {
      return setMessage({ type: "error", text: t('settings_errorUsernameEmpty') });
    }

    setLoading(prev => ({ ...prev, username: true }));
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch(`${API_URL}/api/user/username`, {
        method: "PUT",
        credentials: 'include',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: trimmed_username }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage({ type: "success", text: t('settings_successUsername') });
      } else {
        setMessage({ type: "error", text: data.message || t('settings_errorUsernameUpdate') });
      }
    } catch (error) {
      setMessage({ type: "error", text: t('settings_networkError') });
    } finally {
      setLoading(prev => ({ ...prev, username: false }));
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!currentPassword.trim()) {
      return setMessage({ type: "error", text: t('settings_errorCurrentPasswordEmpty') });
    }

    if (!password.trim()) {
      return setMessage({ type: "error", text: t('settings_errorPasswordEmpty') });
    }

    if (password !== confirmPassword) {
      return setMessage({ type: "error", text: t('settings_errorPasswordsDoNotMatch') });
    }

    if (password.length < 8) {
      return setMessage({ type: "error", text: t('settings_errorPasswordMinLength') });
    }

    setLoading(prev => ({ ...prev, password: true }));
    setMessage({ type: "", text: "" });
    try {
      const response = await fetch(`${API_URL}/api/user/password`, {
        method: "PUT",
        credentials: 'include',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: t('settings_successPassword') });
        setPassword("");
        setConfirmPassword("");
        setCurrentPassword("");
      } else {
        setMessage({ type: "error", text: data.message || t('settings_errorPasswordUpdate') });
      }
    } catch (error) {
      setMessage({ type: "error", text: t('settings_networkError') });
    } finally {
      setLoading(prev => ({ ...prev, password: false }));
    }
  };

  const handleDeleteAccountAndData = async (e) => {
    setMessage({ type: "", text: "" });
    setDeleting(true)
    try {
      const response = await fetch(`${API_URL}/api/user/account`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json " },
      });

      const data = await response.json();

      if (response.ok) {
        window.location.href = "/";
      } else {
        setMessage({ type: "error", text: data.message || "Deletion failed." });
        setDeleteModalOpen(false);
      }
    } catch (error) {
      setMessage({ type: "error", text: t('settings_networkError') });
      setDeleteModalOpen(false);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      {message.text && (
        <div role="alert" className={`mb-4 p-3 rounded-md mx-10 mt-5 ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {message.text}
        </div>
      )}
      
      <div aria-hidden={deleteModalOpen ? "true" : undefined} className="m-10 flex justify-evenly flex-col md:flex-row gap-10">

        <div className="grid gap-6">
          <div>
            <label htmlFor="userNameInput" className="block mb-2.5 text-xl font-bold text-black dark:text-white">
              {t('settings_usernameTitle')}
            </label>
            <div className="flex max-w-md">
              <input
                type="text"
                id="userNameInput"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black placeholder:text-gray-600 text-heading text-sm rounded block flex-1 px-3 py-2.5 shadow-xs"
                placeholder={t('settings_usernamePlaceholder')}
                required
              />
            </div>
            <p className="mt-1 text-sm text-gray-600">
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
            <label htmlFor="passwordInput" className="block mb-2.5 text-xl font-bold text-black dark:text-white">
              {t('settings_passwordTitle')}
            </label>
            <div className="grid gap-3 max-w-md">
              <div className="flex flex-col gap-3">
                <label htmlFor="currentPasswordInput" className="block mb-2.5 text-xl font-bold text-black dark:text-white">
                  {t('settings_currentPasswordLabel')}
                </label>
                <input
                  type="password"
                  id="currentPasswordInput"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black placeholder:text-gray-600 text-sm rounded block flex-1 px-3 py-2.5 shadow-xs"
                  placeholder={t('settings_currentPasswordPlaceholder')}
                  required
                />
                <label htmlFor="passwordInput" className="block mb-2.5 text-xl font-bold text-black dark:text-white">
                  {t('settings_EnterNewPasswordTitle')}
                </label>
                <input
                  type="password"
                  id="passwordInput"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black placeholder:text-gray-600 text-sm rounded block flex-1 px-3 py-2.5 shadow-xs"
                  placeholder={t('settings_passwordPlaceholder')}
                  required
                />
                <label htmlFor="confirmPasswordInput" className="block mb-2.5 text-xl font-bold text-black dark:text-white">
                  {t('settings_confirmPasswordLabel')}
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="text-black bg-white dark:bg-black dark:text-white border dark:border-white border-black text-sm rounded block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-600"
                  placeholder={t('settings_confirmPasswordPlaceholder')}
                  required
                />
              </div>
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

        <div className="space-y-2 flex flex-col justify-center md:justify-end items-center md:items-end">
          <div className="flex flex-col space-y-2 items-center md:items-end">
            <h2 className="text-xl font-bold text-black dark:text-white w-full md:max-w-1/2">
              {t('settings_deleteAccountTitle')}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 w-full md:max-w-1/2">
              {t('settings_deleteAccountDescription')}
            </p>

            <button
              type="button"
              onClick={() => setDeleteModalOpen(true)}
              className="max-w-1/2 w-full text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 shadow-xs font-medium leading-5 text-sm px-4 py-2.5 focus:outline-none rounded-sm"
            >
              {t('settings_deleteAccountButton')}
            </button>
          </div>
        </div>

        {deleteModalOpen && (
          <div className="overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
            <div className="relative p-4 w-full max-w-md max-h-full">
              <div className="relative bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-4 md:p-6">
                <button
                  type="button"
                  onClick={() => { setDeleteModalOpen(false); }}
                  disabled={deleting}
                  aria-modal="true"s
                  aria-labelledby="delete-modal-title"
                  tabIndex={-1}
                  className="absolute top-3 end-2.5 text-gray-500 dark:text-gray-400 bg-transparent hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-900 dark:hover:text-white rounded-lg text-sm w-9 h-9 ms-auto inline-flex justify-center items-center"
                >
                  <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
                  </svg>
                  <span className="sr-only">{t('settings_deleteAccountCancel')}</span>
                </button>


                <div className="p-4 md:p-5 text-center">
                  <svg className="mx-auto mb-4 text-gray-400 dark:text-gray-500 w-12 h-12" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 13V8m0 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <h3 id="delete-modal-title" className="mb-6 text-gray-800 dark:text-gray-200 text-base font-medium">
                    {t('settings_deleteAccountConfirmDescription')}
                  </h3>

                  <div className="flex items-center space-x-4 justify-center">
                    <button
                      type="button"
                      onClick={handleDeleteAccountAndData}
                      disabled={deleting}
                      className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {deleting ? t('settings_deletingButton') : t('settings_deleteAccountFinalButton')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteModalOpen(false)}
                      disabled={deleting}
                      className="text-gray-700 dark:text-gray-200 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none"
                    >
                      {t('settings_deleteAccountCancel')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsComponent;