import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import CookiePolicy from "../components/CookiePolicy.jsx";



const CookiePolicyPage = () => {
  
  return (
    <div className="min-h-screen min-w-screen">
      <Header />
      
      <div className="flex flex-col items-start justify-center relative z-10 p-5 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white ">
        <CookiePolicy />
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicyPage;