import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";

const SingleBookPage = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isbn } = useParams();
  const navigate = useNavigate();


  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentImageUrl, setCurrentImageUrl] = useState("");
  const [imageUrls, setImageUrls] = useState([]);

  
  useEffect(() => {
    if (book) {
      const urls = [
        book.image_url_l,
        "https://placehold.co/400x500",
      ].filter(Boolean);
      
      setImageUrls(urls);
      setCurrentImageIndex(0);
      setCurrentImageUrl(urls[0] || "https://placehold.co/400x500");
    }
  }, [book]);

  const handleImageLoad = (e) => {
    const img = e.target;
    
    if (img.naturalWidth === 1 && img.naturalHeight === 1) {
      const nextIndex = currentImageIndex + 1;
      if (nextIndex < imageUrls.length) {
        setCurrentImageIndex(nextIndex);
        setCurrentImageUrl(imageUrls[nextIndex]);
      }
    }
  };

  const handleImageError = (e) => {
    // Fallback for network errors or completely broken URLs
    const nextIndex = currentImageIndex + 1;
    if (nextIndex < imageUrls.length) {
      setCurrentImageIndex(nextIndex);
      setCurrentImageUrl(imageUrls[nextIndex]);
    } else {
      // If no more URLs, set to final fallback
      setCurrentImageUrl("https://placehold.co/400x500");
    }
  };

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:5000/api/books/${encodeURIComponent(isbn)}`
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

  if (loading) return <div className="text-center p-8">Loading...</div>;
  if (error)
    return <div className="text-center p-8 text-red-500">Error: {error}</div>;
  if (!book) return <div className="text-center p-8">Book not found</div>;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 rounded-lg border text-black border-black dark:text-white dark:border-white hover:bg-gray-200 dark:hover:bg-gray-600"
        >
          ← Back
        </button>

        <div className="flex flex-col  border rounded-lg shadow-lg w-1/2 mx-auto">
          <div className="flex flex-col items-center">
            <div className="px-10 pt-10">
              <img
                

                src={currentImageUrl}
                alt={`Cover of ${book.book_title}`}
                className="w-full rounded-lg shadow-md"
                onLoad={handleImageLoad}
                onError={handleImageError}
              />
            </div>

            <div className=" text-black dark:text-white p-10">
              <h1 className="text-3xl font-bold mb-4">{book.book_title}</h1>

              <div className="space-y-3">
                <p className="text-xl ">
                  <strong>Author:</strong> {book.book_author || "Unknown"}
                </p>

                <p className="text-lg ">
                  <strong>Publication Year:</strong>{" "}
                  {book.year_of_publication || "Unknown"}
                </p>

                {book.publisher && (
                  <p className="text-lg">
                    <strong>Publisher:</strong> {book.publisher}
                  </p>
                )}

                <p className="text-lg">
                  <strong>ISBN:</strong> {book.isbn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBookPage;
