import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { PrivacyPolicy } from "../components/PrivacyPolicy.jsx";



const PrivacyPolicyPage = () => {
  
  return (
    <div className="min-h-screen min-w-screen">
      <Header />
      
      <div className="flex flex-col items-start f justify-center relative z-10 p-5 text-black dark:text-white bg-white dark:bg-black border-black dark:border-white ">
        <PrivacyPolicy />
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;