import Header from "../components/Header.jsx";
import SearchBar from "../components/SearchBar.jsx";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="text-center font-bold p-5 text-7xl">TheLibrarium</div>
        <SearchBar />
      </div>
    </div>
  );
};

export default HomePage;
