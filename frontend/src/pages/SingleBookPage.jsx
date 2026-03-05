import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import SingleBookComponent from "../components/SingleBookComponent";
import { useBookStatus } from "../hooks/useBookStatus";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

const SingleBookPage = () => {
  const { t } = useTranslation();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isbn } = useParams();
  const navigate = useNavigate();

  const {
    hasBook,
    isCheckingBookStatus,
    isAddingBook,
    isRemovingBook,
    setIsAddingBook,
    setIsRemovingBook,
    setHasBook,
  } = useBookStatus(isbn);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleAddBook = async () => {
    try {
      setIsAddingBook(true);
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/user/books/${encodeURIComponent(isbn)}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 401) {
        alert(t('singleBook_addLoginPrompt'));
        navigate("/sign-in");
        return;
      }
      
      if (response.status === 409) {
        setHasBook(true);
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add book");
      }

      const data = await response.json();
      setHasBook(true);

      alert(t('singleBook_addSuccess'));
    } catch (error) {
      console.error("Error adding book:", error);
      alert(`${t('errorLabel')} ${error.message}`);
    } finally {
      setIsAddingBook(false);
    }
  };

  const handleRemoveBook = async () => {
    if (!window.confirm(t('singleBook_confirmRemove'))) {
      return;
    }

    try {
      setIsRemovingBook(true);
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/user/books/${encodeURIComponent(isbn)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 401) {
        alert(t('singleBook_manageLoginPrompt'));
        navigate("/sign-in");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to remove book");
      }

      setHasBook(false);

      alert(t('singleBook_removeSuccess'));
    } catch (error) {
      console.error("Error removing book: ", error);
      alert(`${t('errorLabel')} ${error.message}`);
    } finally {
      setIsRemovingBook(false);
    }
  };

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${API_URL}/api/books/${encodeURIComponent(isbn)}`
        );

        const responseText = await response.text();

        if (!response.ok) {
          throw new Error("Book not found");
        }

        let bookData;
        try {
          bookData = JSON.parse(responseText);
        } catch (parseError) {
          console.error("JSON parse error:", parseError);
          throw new Error("Invalid JSON response from server");
        } finally {
          setLoading(false);
        }

        setBook(bookData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [isbn]);

  if (loading) return <div className="text-center p-8">{t('singleBook_loading')}</div>;
  if (error)
    return <div className="text-center p-8 text-red-500">{t('errorLabel')} {error}</div>;
  if (!book) return <div className="text-center p-8">{t('singleBook_notFound')}</div>;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />

      <div className="container mx-auto sm:w-lg ">
        <div className="py-10">
          <button
            onClick={() => navigate(-1)}
            className=" px-4 py-2 rounded-lg border text-black border-black dark:text-white dark:border-white hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            {t('singleBook_backButton')}
          </button>
        </div>

        <div className="mb-10">
          <SingleBookComponent
            book={book}
            onAddBook={handleAddBook}
            onRemoveBook={handleRemoveBook}
            hasBook={hasBook}
            isCheckingBookStatus={isCheckingBookStatus}
            isAddingBook={isAddingBook}
            isRemovingBook={isRemovingBook}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SingleBookPage;