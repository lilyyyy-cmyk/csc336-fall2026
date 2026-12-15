import { Routes, Route, Link } from "react-router-dom";
import Desk from "./pages/Desk.jsx";
import Stats from "./pages/Stats.jsx";
import Archive from "./pages/Archive.jsx";

function App() {

  return (
    <>
      <div>
        <nav>
          <Link to="/">Desk</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Desk />} />
        </Routes>
      </div>
    </>
  )
}

export default App
