import { Avatar } from "flowbite-react";
import Header from "../components/Header";
import UserBookList from "../components/UserBookList";
import SettingsComponent from "../components/SettingsComponent";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

const AccountPage = () => {
  const { t } = useTranslation();
  const { token, user, isLoggedIn } = useAuth();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("collection");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!isLoggedIn()) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserDetails(data);
        } else {
          console.error("Failed to fetch user details");
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
      } finally { 
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    };

    fetchUserDetails();
  }, [token, isLoggedIn]);

  if (!isLoggedIn()) {
    return (
      <div className="min-h-screen min-w-screen">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">{t('account_pleaseLogin')}</h2>
            <p className="text-gray-600 mb-6">{t('account_needToBeLoggedIn')}</p>
            <a
              href="/sign-in"
              className="px-6 py-2 border bg-white text-black border-black dark:bg-black dark:text-white dark:border-white rounded-lg"
            >
              {t('account_logIn')}
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen min-w-screen">
        <Header />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border text-blue-600"></div>
            <p className="mt-4 text-gray-600">{t('account_loadingProfile')}</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const displayName = userDetails?.username || user?.username || t('account_userFallback');
  const joiningDate = userDetails?.created_at
    ? new Date(userDetails.created_at).toLocaleDateString()
    : "N/A";

  return (
    <div className="min-h-screen min-w-screen">
      <Header />

      <div className="flex flex-col items-center justify-start min-h-screen">
        <div className="w-full sm:w-3/5 md:w-4/5 lg:w-4/5 sm:border text-black dark:text-white bg-white dark:bg-black border-black dark:border-white rounded-2xl m-5">
          <div className="flex flex-wrap items-center gap-2 p-10">
            <Avatar img="https://placehold.net/avatar-2.png" size="xl"></Avatar>
            <div className="space-y-1 pl-5 font-medium dark:text-white">
              <div className="text-lg font-bold text-black dark:text-white">
                {displayName}
              </div>
              <div className="text-md text-gray-500 dark:text-gray-400">
                {t('account_joined', { date: joiningDate })}
              </div>
            </div>
          </div>

          <div className="">
            <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-body">
              <li className="">
                <button
                  onClick={() => setActiveTab("collection")}
                  className={`inline-flex items-center justify-center p-4 border-b group ${
                    activeTab === "collection"
                      ? "text-black border-black dark:border-white dark:text-white"
                      : "border-transparent dark:hover:text-gray-300 hover:text-gray-500"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 me-2 ${
                      activeTab === "collection"
                        ? "text-fg-brand"
                        : "text-body group-hover:text-fg-brand"
                    }`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6.03v13m0-13c-2.819-.831-4.715-1.076-8.029-1.023A.99.99 0 0 0 3 6v11c0 .563.466 1.014 1.03 1.007 3.122-.043 5.018.212 7.97 1.023m0-13c2.819-.831 4.715-1.076 8.029-1.023A.99.99 0 0 1 21 6v11c0 .563-.466 1.014-1.03 1.007-3.122-.043-5.018.212-7.97 1.023"
                    />
                  </svg>
                  {t('account_bookCollection')}
                </button>
              </li>

              <li className="me-2">
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`inline-flex items-center justify-center p-4 border-b group ${
                    activeTab === "settings"
                      ? "text-black border-black dark:border-white dark:text-white"
                      : "border-transparent dark:hover:text-gray-300 hover:text-gray-500 "
                  }`}
                >
                  <svg
                    className={`w-4 h-4 me-2 ${
                      activeTab === "settings"
                        ? "text-fg-brand"
                        : "text-body group-hover:text-fg-brand"
                    }`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"
                    />
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                  {t('account_settings')}
                </button>
              </li>
            </ul>
          </div>

          <div className="p-4">
            {activeTab === "collection" && (
              <>
                <div className="flex flex-col justify-center items-center my-10">
                  <h1 className="text-black dark:text-white font-bold text-4xl">
                    {t('account_yourCollection')}
                  </h1>
                </div>
                <UserBookList />
              </>
            )}

            {activeTab === "settings" && <SettingsComponent />}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AccountPage;