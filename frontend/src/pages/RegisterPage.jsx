import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import SignUpComponent from "../components/SignUpComponent.jsx";

const SignUpPage = () => {

    return (
    <div className="min-h-screen min-w-screen">
      <Header />
      <div className="flex flex-col h-screen justify-center items-center">
        <SignUpComponent />
      </div>
      <Footer />
    </div>
  );
}

export default SignUpPage;