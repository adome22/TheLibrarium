import Header from "../components/Header.jsx";
import SearchBar from "../components/SearchBar.jsx";

const HomePage = () => {
    return (
        <div className="min-h-screen min-w-screen">
            <Header />

            <div className="flex-col min-h-screen items-center justify-center">
                
                <div className="text-center p-5 text-5xl">TheLibrarium</div>
                <SearchBar />
                
            </div>
        </div>
    )
}

export default HomePage;