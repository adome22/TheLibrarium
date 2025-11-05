import { Route, Routes } from "react-router";

import HomePage from "./pages/HomePage";

function App() {
// On page load or when changing themes, best to add inline in `head` to avoid FOUC
    
  return (
    <div className="">
      
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>

    </div>
  )
}

export default App;
