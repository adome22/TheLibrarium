import Header from "../components/Header.jsx";
import BookList from "../components/BookList.jsx";
import Footer from "../components/Footer.jsx";

const HomePage = () => {
  
  return (
    <div className="min-h-screen min-w-screen">
      <Header />
      
      <main className="min-h-screen flex items-center justify-center relative z-10 p-5 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white ">
        <BookList />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
