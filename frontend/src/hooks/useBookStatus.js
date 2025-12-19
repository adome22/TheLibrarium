import { useState, useEffect, useCallback } from "react";

export const useBookStatus = (isbn) => {
  const [hasBook, setHasBook] = useState(false);
  const [isCheckingBookStatus, setIsCheckingBookStatus] = useState(true);
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [isRemovingBook, setIsRemovingBook] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const checkBookStatus = useCallback(async () => {
    try {
        setIsCheckingBookStatus(true);
        const token = localStorage.getItem("token");

        const response = await fetch(
            `${API_URL}/api/user/books/${encodeURIComponent(isbn)}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": 'application/json',
                },
            }
        );

        if (response.ok) {
            const data = await response.json();
            setTimeout(() => {
                setHasBook(data.hasBook);
                setIsCheckingBookStatus(false);
            }, 500);
        }
    } catch (error) {
        console.error("Error checking book status", error);
        setTimeout(() => {
            setHasBook(false);
            setIsCheckingBookStatus(false);
        }, 500);
    }
  }, [isbn]);

  useEffect(() => {
    if (isbn) {
        checkBookStatus();
    }
  }, [isbn, checkBookStatus]);

  return {
    hasBook,
    isCheckingBookStatus,
    isAddingBook,
    isRemovingBook,
    setIsAddingBook,
    setIsRemovingBook,
    setHasBook,
    checkBookStatus,
  };
};