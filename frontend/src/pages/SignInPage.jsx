import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import SignInComponent from "../components/SignInComponent.jsx";


const SignInPage = () => {
  return (
      <div className="min-h-screen min-w-screen">
        <Header />
        <main className="flex flex-col h-screen justify-center items-center">
          <SignInComponent />
        </main>
        <Footer />
      </div>
  );
};

export default SignInPage;
