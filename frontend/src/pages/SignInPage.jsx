import Header from "../components/Header.jsx";
import SignInComponent from "../components/SignInComponent.jsx";


const SignInPage = () => {
  return (
      <div className="min-h-screen min-w-screen">
        <Header />
        <div className="flex flex-col h-screen justify-center items-center">
          <SignInComponent />
        </div>
      </div>
  );
};

export default SignInPage;
